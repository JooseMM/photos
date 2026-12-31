package routes

import (
	"database/sql"
	"errors"
	"io"
	"log"
	"net/http"
	"os"
	"photos-backend/internal/core"
	"photos-backend/internal/photos/services"
	"strconv"
	"time"

	"github.com/google/uuid"
)

func Register(mux *http.ServeMux, sql *sql.DB) {
	mux.HandleFunc("GET /photos", func(w http.ResponseWriter, r *http.Request) {
		log.Print("INFO: processing request /photos")

		q := r.URL.Query()
		rawStart := q.Get("startDate")
		rawEnd := q.Get("endDate")

		limit := 20
		if raw := q.Get("limit"); raw != "" {
			if v, err := strconv.Atoi(raw); err == nil && v > 0 {
				limit = min(v, 100)
			}
		}

		offset := 0
		if raw := q.Get("offset"); raw != "" {
			if v, err := strconv.Atoi(raw); err == nil && v >= 0 {
				offset = v * limit
			}
		}

		var start time.Time
		var end time.Time

		if rawStart != "" {
			parsed, err := time.Parse("2006-12-01", rawStart)
			if err != nil {
				response := &core.ApiError{
					Status:  http.StatusUnprocessableEntity,
					Message: "invalid date range",
				}

				core.WriteJSON(w, response.Status, response)
			}

			start = parsed
		}

		if rawEnd != "" {
			parsed, err := time.Parse("2006-12-01", rawStart)
			if err != nil {
				response := &core.ApiError{
					Status:  http.StatusUnprocessableEntity,
					Message: "invalid date range",
				}

				core.WriteJSON(w, response.Status, response)
			}

			end = parsed
		}

		pagination := &core.PaginationRequest[core.DateRange]{
			Offset: offset,
			Limit:  limit,
			Filter: core.DateRange{Start: start, End: end},
		}

		photos, err := services.GetImages(r.Context(), sql, pagination)
		if err != nil {
			core.WriteJSON(w, err.Status, err)
			return
		}

		core.WriteJSON(w, photos.Status, photos)
	})

	mux.HandleFunc("POST /photos", func(w http.ResponseWriter, r *http.Request) {
		log.Print("INFO: processing request /photos")
		const maxUploadBytes = 30 << 20
		r.Body = http.MaxBytesReader(w, r.Body, maxUploadBytes)
		defer r.Body.Close()

		mr, err := r.MultipartReader()
		if err != nil {
			core.WriteJSON(w, http.StatusBadRequest, &core.ApiError{
				Message: "expected multipart/form-data",
				Status:  http.StatusBadRequest,
			})
			return
		}

		uploaded := 0
		var failed = []string{}

		for {
			part, err := mr.NextPart()
			if err == io.EOF {
				break
			}
			if err != nil {
				if _, ok := errors.AsType[*http.MaxBytesError](err); ok {
					core.WriteJSON(w, http.StatusRequestEntityTooLarge, &core.ApiError{
						Message: "file too large",
						Status:  http.StatusRequestEntityTooLarge,
					})
					return
				}
				core.WriteJSON(w, http.StatusBadRequest, &core.ApiError{
					Message: "invalid multipart payload",
					Status:  http.StatusBadRequest,
				})
				return
			}

			if part.FormName() != "photo" {
				_ = part.Close()
				continue
			}

			storagePath := os.Getenv("STORAGE_PATH")
			if storagePath == "" {
				log.Panic("missing STORAGE_PATH enviroment variable")
			}

			_, errResponse := services.SaveImageStream(r.Context(), storagePath, part, sql)
			_ = part.Close()

			if errResponse != nil {
				filename := part.FileName()
				failed = append(failed, filename+": "+errResponse.Message)
				continue
			}
			uploaded++
		}

		if uploaded == 0 && len(failed) == 0 {
			core.WriteJSON(w, http.StatusBadRequest, &core.ApiError{
				Message: "missing photo field",
				Status:  http.StatusBadRequest,
			})
			return
		}

		status := http.StatusCreated
		if uploaded == 0 {
			status = http.StatusUnprocessableEntity
		} else if len(failed) > 0 {
			status = http.StatusMultiStatus
		}

		response := &core.ApiResponse[map[string]any]{
			Status: status,
			Data: map[string]any{
				"uploaded": uploaded,
				"failed":   failed,
			},
		}

		core.WriteJSON(w, status, response)
	})

	mux.HandleFunc("GET /photos/{id}", func(w http.ResponseWriter, r *http.Request) {
		rawId := r.PathValue("id")
		if rawId == "" {
			response := &core.ApiError{
				Status:  http.StatusBadRequest,
				Message: "missing photo id",
			}
			core.WriteJSON(w, response.Status, response)
			return
		}

		id, parseErr := uuid.Parse(rawId)
		if parseErr != nil {
			response := &core.ApiError{
				Status:  http.StatusBadRequest,
				Message: "invalid photo id",
			}
			log.Printf("ERROR trying to delete a photo: %v", parseErr)
			core.WriteJSON(w, response.Status, response)
			return
		}

		idStr := id.String()
		p, err := services.GetSingleImage(r.Context(), &idStr, sql)
		if err != nil {
			core.WriteJSON(w, err.Status, err)
			return
		}

		core.WriteJSON(w, p.Status, p)
	})

	mux.HandleFunc("DELETE /photos/{id}", func(w http.ResponseWriter, r *http.Request) {
		rawId := r.PathValue("id")
		if rawId == "" {
			response := &core.ApiError{
				Status:  http.StatusBadRequest,
				Message: "missing photo id",
			}
			core.WriteJSON(w, response.Status, response)
			return
		}

		id, parseErr := uuid.Parse(rawId)
		if parseErr != nil {
			response := &core.ApiError{
				Status:  http.StatusBadRequest,
				Message: "invalid photo id",
			}
			log.Printf("ERROR trying to delete a photo: %v", parseErr)
			core.WriteJSON(w, response.Status, response)
			return
		}

		idStr := id.String()
		err := services.DeleteImage(r.Context(), &idStr, sql)
		if err != nil {
			core.WriteJSON(w, err.Status, err)
			return
		}

		w.WriteHeader(http.StatusNoContent)
	})
}
