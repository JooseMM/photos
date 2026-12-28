package main

import (
	"context"
	"log"
	"net/http"
	"photos-backend/internal/db"
	"photos-backend/internal/photos/routes"
	"time"
)

func main() {
	mux := http.NewServeMux()

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	sqlDb, err := db.Open(ctx, "./data/photos.db")
	if err != nil {
		log.Fatal(err)
	}
	defer sqlDb.Close()

	routes.Register(mux, sqlDb)

	server := &http.Server{
		Addr:         ":8000",
		Handler:      mux,
		ReadTimeout:  5 * time.Second,
		WriteTimeout: 10 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	log.Print("Listening on http://localhost:8000")
	if err := server.ListenAndServe(); err != nil {
		log.Fatal(err)
	}
}
