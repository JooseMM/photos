package routes

import (
	"database/sql"
	"errors"
	"io"
	"log"
	"net/http"
	"photos-backend/internal/core"
	"photos-backend/internal/photos/services"
)

func Register(mux *http.ServeMux, sql *sql.DB) {
	mux.HandleFunc("GET /photos", func(w http.ResponseWriter, r *http.Request) {
		log.Print("INFO: processing request /photos")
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

			_, errResponse := services.SaveImageStream(r.Context(), "Storage/", part, sql)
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

}
