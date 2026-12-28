package models

import "time"

type Photo struct {
	Id        string    `json:"id"`
	Path      string    `json:"path"`
	CreatedAt time.Time `json:"createdAt"`
}

type PhotoResponse struct {
	Id        string    `json:"id"`
	Url       string    `json:"url"`
	CreatedAt time.Time `json:"createdAt"`
}

func (p *Photo) ToPhotoRequest() *PhotoResponse {
	const HOST = "http://localhost:8000"

	return &PhotoResponse{
		Id:        p.Id,
		Url:       HOST + "/" + p.Path,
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
