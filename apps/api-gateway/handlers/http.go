package handlers

import (
	"encoding/json"
	"myshoping/apps/api-gateway/entity"
	"myshoping/apps/api-gateway/servise"
	"net/http"
)

func GetListing(w http.ResponseWriter, r *http.Request, service servise.IService) {
	listing, err := service.GetListing(r.URL.Query().Get("id"))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	json.NewEncoder(w).Encode(listing)
}

func CreateListing(w http.ResponseWriter, r *http.Request, service servise.IService) {
	var listing entity.Listing
	err := json.NewDecoder(r.Body).Decode(&listing)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	listing, err = service.CreateListing(listing)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	json.NewEncoder(w).Encode(listing)
}

func UpdateListing(w http.ResponseWriter, r *http.Request, service servise.IService) {
	var listing entity.Listing
	err := json.NewDecoder(r.Body).Decode(&listing)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	listing, err = service.UpdateListing(listing)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	json.NewEncoder(w).Encode(listing)
}
func DeleteListing(w http.ResponseWriter, r *http.Request, service servise.IService) {
	err := service.DeleteListing(r.URL.Query().Get("id"))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	json.NewEncoder(w).Encode(map[string]string{"message": "Listing deleted successfully"})
}
