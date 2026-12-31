package repositories

import (
	"context"
	"database/sql"
	"log"
	"net/http"
	"photos-backend/internal/core"
	"photos-backend/internal/photos/models"
	"time"
)

const Schema = `
CREATE TABLE IF NOT EXISTS photos (
	id TEXT PRIMARY KEY,
	path TEXT NOT NULL,
	size_mb INTEGER NOT NULL,
	format TEXT NOT NULL,
	created_at TEXT NOT NULL
);
`

func Save(ctx context.Context, sqlDB *sql.DB, photo *models.Photo) error {
	_, err := sqlDB.ExecContext(
		ctx,
		`INSERT INTO photos (id, path, size_mb, format, created_at)
		 VALUES (?, ?, ?, ?, ?)`,
		photo.Id, photo.Path, photo.SizeBytes, photo.Format, photo.CreatedAt.Format(time.RFC3339),
	)
	return err
}

func GetAll(
	ctx context.Context,
	pagination *core.PaginationRequest[core.DateRange],
	sqlDB *sql.DB,
) ([]models.Photo, error) {
	query := `
		SELECT id, path, size_mb, format, created_at
		FROM photos
		WHERE 1=1
	`
	args := make([]any, 0, 4)

	if pagination != nil {
		if !pagination.Filter.Start.IsZero() {
			query += " AND created_at >= ?"
			args = append(args, pagination.Filter.Start.UTC().Format(time.RFC3339))
		}
		if !pagination.Filter.End.IsZero() {
			query += " AND created_at <= ?"
			args = append(args, pagination.Filter.End.UTC().Format(time.RFC3339))
		}
	}

	query += " ORDER BY created_at DESC"

	limit := 20
	offset := 0
	if pagination != nil {
		if pagination.Limit > 0 {
			limit = pagination.Limit
		}
		if pagination.Offset > 0 {
			offset = pagination.Offset
		}
	}

	query += " LIMIT ? OFFSET ?"
	args = append(args, limit, offset)

	rows, err := sqlDB.QueryContext(ctx, query, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	photos := make([]models.Photo, 0)
	for rows.Next() {
		var (
			photo     models.Photo
			createdAt string
		)
		if err := rows.Scan(
			&photo.Id,
			&photo.Path,
			&photo.SizeBytes,
			&photo.Format,
			&createdAt,
		); err != nil {
			return nil, err
		}

		parsed, err := time.Parse(time.RFC3339, createdAt)
		if err != nil {
			return nil, err
		}
		photo.CreatedAt = parsed
		photos = append(photos, photo)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return photos, nil
}

func GetById(
	ctx context.Context,
	id *string,
	sqlDB *sql.DB,
) (*models.Photo, error) {
	query := `
		SELECT id, path, size_mb, format, created_at
		FROM photos
		WHERE id=?
	`
	rows := sqlDB.QueryRowContext(ctx, query, id)

	var photo models.Photo
	var createdAt string
	if err := rows.Scan(
		&photo.Id,
		&photo.Path,
		&photo.SizeBytes,
		&photo.Format,
		&createdAt,
	); err != nil {
		return nil, err
	}

	parsed, err := time.Parse(time.RFC3339, createdAt)
	if err != nil {
		return nil, err
	}
	photo.CreatedAt = parsed

	return &photo, nil
}

func DeleteById(
	ctx context.Context,
	id *string,
	sqlDB *sql.DB,
) *core.ApiError {
	query := `
		DELETE FROM photos WHERE id=?
	`
	res, err := sqlDB.ExecContext(ctx, query, id)
	if err != nil {
		log.Printf("ERROR unable to remove row of ID %s: %v", *id, err)
		return &core.ApiError{
			Status:  http.StatusInternalServerError,
			Message: "unable to remove row in database.",
		}
	}

	count, err := res.RowsAffected()
	if err != nil || count < 1 {
		log.Printf("ERROR unable to remove row of ID %s: %v", *id, err)
		return &core.ApiError{
			Status:  http.StatusInternalServerError,
			Message: "unable to remove row in database.",
		}
	}

	return nil
}
