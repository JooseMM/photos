package repositories

import (
	"context"
	"database/sql"
	"photos-backend/internal/photos/models"
	"time"
)

const Schema = `
CREATE TABLE IF NOT EXISTS photos (
	id TEXT PRIMARY KEY,
	path TEXT NOT NULL,
	created_at TEXT NOT NULL
);
`
func SavePhotoInfo(ctx context.Context, sqlDB *sql.DB, photo *models.Photo) error {
	_, err := sqlDB.ExecContext(
		ctx,
		`INSERT INTO photos (id, path, created_at)
		 VALUES (?, ?, ?)`,
		photo.Id, photo.Path, photo.CreatedAt.Format(time.RFC3339),
	)
	return err
}
