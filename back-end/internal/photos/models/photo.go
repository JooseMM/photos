package models

import "time"

type Photo struct {
	Id        string    `json:"id"`
	Path      string    `json:"path"`
	CreatedAt time.Time `json:"createdAt"`
}

func NewPhoto(id string, path string) *Photo {
	return &Photo{
		Id:        id,
		Path:      path,
		CreatedAt: time.Now().UTC(),
	}
}
