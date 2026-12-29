package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"photos-backend/internal/core"
	"photos-backend/internal/db"
	"photos-backend/internal/photos/routes"
	"time"

	"github.com/joho/godotenv"
)

func main() {
	mux := http.NewServeMux()

	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, relying on system environment variables")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	dbFile := os.Getenv("DB_FILE")
	if dbFile == "" {
		log.Fatal("Missing DB_FILE enviroment variable")
	}

	sqlDb, err := db.Open(ctx, dbFile)
	if err != nil {
		log.Fatal(err)
	}
	defer sqlDb.Close()

	routes.Register(mux, sqlDb)


	storagePath := os.Getenv("STORAGE_PATH")
	if storagePath == "" {
		log.Fatal("Missing STORAGE_PATH enviroment variable")
	}

	storageDir := filepath.Clean(storagePath)
	fileServer := http.FileServer(http.Dir(storageDir))

	mux.Handle("GET /storage/", http.StripPrefix("/storage/", core.DisableDirListing(fileServer)))

	port := os.Getenv("PORT")
	if port == "" {
		port = "8000"
	}

	handler := core.CorsMiddleware(
		[]string{"http://localhost:3000"},
		mux,
	)

	server := &http.Server{
		Addr:         ":" + port,
		Handler:      handler,
		ReadTimeout:  5 * time.Second,
		WriteTimeout: 10 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	log.Print("Listening on http://localhost:" + port)
	if err := server.ListenAndServe(); err != nil {
		log.Fatal(err)
	}
}
