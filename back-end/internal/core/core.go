package core

import (
	"encoding/json"
	"net/http"
	"strings"
	"time"
)

type ApiError struct {
	Status  int    `json:"status"`
	Message string `json:"message"`
}

type ApiResponse[T any] struct {
	Status  int    `json:"status"`
	Data    T      `json:"data"`
	Message string `json:"message"`
}

type DateRange struct {
	Start time.Time
	End   time.Time
}

type PaginationRequest[T any] struct {
	Offset int
	Limit  int
	Filter T
}

func WriteJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

func DisableDirListing(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasSuffix(r.URL.Path, "/") {
			http.NotFound(w, r)
			return
		}
		next.ServeHTTP(w, r)
	})
}
