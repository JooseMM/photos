package models

import (
	"os"
	"path/filepath"
	"time"
)

type Photo struct {
	Id        string
	Path      string
	SizeMb    float32
	Format    string
	CreatedAt time.Time
}

type PhotoResponse struct {
	Id        string    `json:"id"`
	Url       string    `json:"url"`
	CreatedAt time.Time `json:"createdAt"`
}

func (p *Photo) ToPhotoRequest() *PhotoResponse {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8000"
	}

	HOST := "http://localhost:" + port + "/storage"

	path := filepath.ToSlash(p.Path)

	return &PhotoResponse{
		Id:        p.Id,
		Url:       HOST + "/" + path,
		CreatedAt: p.CreatedAt,
	}
}

func NewPhoto(id string, path string) *Photo {
	return &Photo{
		Id:        id,
		Path:      path,
		CreatedAt: time.Now().UTC(),
	}
}
