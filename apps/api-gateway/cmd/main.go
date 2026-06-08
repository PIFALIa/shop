package main

import (
	"context"
	"log"
	"myshoping/apps/api-gateway/handlers"
	"myshoping/apps/api-gateway/servise"
	"net/http"

	"github.com/gorilla/mux"
	"github.com/jackc/pgx/v5/pgxpool"
)

func main() {
	dsn := "postgres://auth_user:auth_pass@auth-db:5432/auth_db?sslmode=disable"
	_, err := pgxpool.New(context.Background(), dsn)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()
	service := servise.NewListingService(db, context.Background(), repository.NewListingRepository(db, context.Background()))
	router := mux.NewRouter()
	router.HandleFunc("/listings", handlers.GetListing(service)).Methods("GET")
	router.HandleFunc("/listings", handlers.CreateListing(service)).Methods("POST")
	router.HandleFunc("/listings", handlers.UpdateListing(service)).Methods("PUT")
	router.HandleFunc("/listings", handlers.DeleteListing(service)).Methods("DELETE")
	http.ListenAndServe(":8080", router)
}
