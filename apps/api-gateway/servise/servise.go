package servise

import (
	"context"
	"database/sql"
	"myshoping/apps/api-gateway/entity"
	"myshoping/apps/api-gateway/reposetory"
)

type IService interface {
	GetListing(id string) (entity.Listing, error)
	CreateListing(listing entity.Listing) (entity.Listing, error)
	UpdateListing(listing entity.Listing) (entity.Listing, error)
	DeleteListing(id string) error
}

type ListingService struct {
	db         *sql.DB
	ctx        context.Context
	repository reposetory.IRepository
}

func NewListingService(db *sql.DB, ctx context.Context) *ListingService {
	return &ListingService{db: db, ctx: ctx}
}

func (s *ListingService) GetListing(id string) (entity.Listing, error) {
	return s.repository.GetListing(id)
}

func (s *ListingService) CreateListing(listing entity.Listing) (entity.Listing, error) {
	return s.repository.CreateListing(listing)
}

func (s *ListingService) UpdateListing(listing entity.Listing) (entity.Listing, error) {
	return s.repository.UpdateListing(listing)
}

func (s *ListingService) DeleteListing(id string) error {
	return s.repository.DeleteListing(id)
}
