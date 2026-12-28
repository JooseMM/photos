package services

import (
	"bytes"
	"context"
	"database/sql"
	"errors"
	"image"
	_ "image/jpeg"
	_ "image/png"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"photos-backend/internal/core"
	"photos-backend/internal/photos/models"
	"photos-backend/internal/photos/repositories"
	"time"

	"github.com/google/uuid"
)

func SaveImageStream(
	ctx context.Context,
	storageDir string,
	src io.Reader,
	database *sql.DB,
) (*core.ApiResponse[string], *core.ApiError) {
	log.Println("START: saving photos")

	sniff := make([]byte, 512)
	n, err := io.ReadFull(src, sniff)
	if err != nil && err != io.EOF && err != io.ErrUnexpectedEOF {
		return nil, &core.ApiError{Message: "failed reading image", Status: http.StatusBadRequest}
	}
	if n == 0 {
		return nil, &core.ApiError{Message: "empty file", Status: http.StatusBadRequest}
	}

	mimeType := http.DetectContentType(sniff[:n])
	ext, ok := imageExtFromMIME(mimeType)
	if !ok {
		return nil, &core.ApiError{
			Message: "unsupported image format [" + mimeType + "]",
			Status:  http.StatusUnsupportedMediaType,
		}
	}

	reader := io.MultiReader(bytes.NewReader(sniff[:n]), src)
	peekBuf := new(bytes.Buffer)
	if _, _, err := image.DecodeConfig(io.TeeReader(reader, peekBuf)); err != nil {
		log.Printf("ERROR: %v", err)
		return nil, &core.ApiError{Message: "corrupt image", Status: http.StatusBadRequest}
	}
	reader = io.MultiReader(peekBuf, reader)

	id := uuid.New().String()
	relPath := filepath.Join(time.Now().UTC().Format("2006/01/02"), id+ext)
	fullPath := filepath.Join(storageDir, relPath)
	if err := os.MkdirAll(filepath.Dir(fullPath), 0o755); err != nil {
		return nil, &core.ApiError{Message: "storage error", Status: http.StatusInternalServerError}
	}

	tmp, err := os.CreateTemp(filepath.Dir(fullPath), ".upload-*")
	if err != nil {
		return nil, &core.ApiError{Message: "storage error", Status: http.StatusInternalServerError}
	}

	tmpName := tmp.Name()
	cleanup := func() {
		_ = tmp.Close()
		_ = os.Remove(tmpName)
	}

	if _, err = io.Copy(tmp, reader); err != nil {
		cleanup()
		if _, ok := errors.AsType[*http.MaxBytesError](err); ok {
			return nil, &core.ApiError{
				Message: "file too large",
				Status:  http.StatusRequestEntityTooLarge,
			}
		}
		return nil, &core.ApiError{
			Message: "failed writing image",
			Status:  http.StatusInternalServerError,
		}
	}

	if err = tmp.Close(); err != nil {
		_ = os.Remove(tmpName)
		return nil, &core.ApiError{Message: "storage error", Status: http.StatusInternalServerError}
	}

	if err := os.Rename(tmpName, fullPath); err != nil {
		_ = os.Remove(tmpName)
		return nil, &core.ApiError{Message: "storage error", Status: http.StatusInternalServerError}
	}

	photoInfo := models.NewPhoto(id, relPath)
	if err := repositories.SavePhotoInfo(ctx, database, photoInfo); err != nil {
		_ = os.Remove(fullPath)
		log.Printf("ERROR: saving photo metadata: %v", err)
		return nil, &core.ApiError{
			Message: "database error",
			Status:  http.StatusInternalServerError,
		}
	}

	return &core.ApiResponse[string]{
		Data:    id,
		Status:  http.StatusCreated,
		Message: "item created successfully",
	}, nil
}

func imageExtFromMIME(mime string) (string, bool) {
	switch mime {
	case "image/jpeg":
		return ".jpg", true
	case "image/png":
		return ".png", true
	default:
		return "", false
	}
}
