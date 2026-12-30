package models

import (
	"os"
	"path/filepath"
	"time"
)

type Photo struct {
	Id        string
	Path      string
	SizeBytes int64
	Format    string
	CreatedAt time.Time
}

type PhotoResponse struct {
	Id        string    `json:"id"`
	Url       string    `json:"url"`
	SizeMb    float64   `json:"sizeMb"`
	Format    string    `json:"format"`
	CreatedAt time.Time `json:"createdAt"`
}

func (p *Photo) ToPhotoRequest() *PhotoResponse {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8000"
	}
	HOST := "http://localhost:" + port + "/storage"
	path := filepath.ToSlash(p.Path)

	const BYTES_MB = float64(1048576)

	return &PhotoResponse{
		Id:        p.Id,
		Url:       HOST + "/" + path,
		SizeMb:    float64(p.SizeBytes) / float64(BYTES_MB),
		Format:    p.Format,
		CreatedAt: p.CreatedAt,
	}
}

func NewPhoto(id string, path string, sizeBytes int64, format string) *Photo {
	/*
	 */

	return &Photo{
		Id:        id,
		Path:      path,
		SizeBytes: sizeBytes,
		Format:    format,
		CreatedAt: time.Now().UTC(),
	}
}
