package reposetory

import (
	"context"
	"database/sql"
	"errors"
	"myshoping/apps/api-gateway/entity"
	"pkg"
	"strconv"
	"time"
)

type IRepository interface {
	GetListing(id string) (entity.Listing, error)
	CreateListing(listing entity.Listing) (entity.Listing, error)
	UpdateListing(listing entity.Listing) (entity.Listing, error)
	DeleteListing(id string) error
}

type ListingRepository struct {
	db  *sql.DB
	ctx context.Context
}

func NewListingRepository(db *sql.DB, ctx context.Context) *ListingRepository {
	return &ListingRepository{db: db, ctx: ctx}
}

func (r *ListingRepository) GetListing(id string) (entity.Listing, error) {
	query := "SELECT id, title, description, price, image, location, category, created_at, updated_at FROM listings WHERE id = ?"
	row := r.db.QueryRowContext(r.ctx, query, id)
	var listing entity.Listing
	err := row.Scan(
		&listing.ID,
		&listing.Title,
		&listing.Description,
		&listing.Price,
		&listing.Image,
		&listing.Location,
		&listing.Category,
		&listing.CreatedAt,
		&listing.UpdatedAt,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return entity.Listing{}, errors.New("listing not found")
		}
		return entity.Listing{}, err
	}
	return listing, nil
}

func (r *ListingRepository) CreateListing(listing entity.Listing) (entity.Listing, error) {
	if err := pkg.ValidateListing(listing); err != nil {
		return entity.Listing{}, err
	}
	query := "INSERT INTO listings (title, description, price, image, location, category) VALUES (?, ?, ?, ?, ?, ?)"
	result, err := r.db.ExecContext(
		r.ctx, query,
		listing.Title,
		listing.Description,
		listing.Price,
		listing.Image,
		listing.Location,
		listing.Category,
	)
	if err != nil {
		return entity.Listing{}, err
	}
	lastInsertId, err := result.LastInsertId()
	if err != nil {
		return entity.Listing{}, err
	}
	listing.ID = strconv.FormatInt(lastInsertId, 10)
	listing.CreatedAt = time.Now().Format(time.RFC3339)
	return listing, nil
}

func (r *ListingRepository) UpdateListing(listing entity.Listing) (entity.Listing, error) {
	if err := pkg.ValidateListing(listing); err != nil {
		return entity.Listing{}, err
	}
	query := "UPDATE listings SET title = ?, description = ?, price = ?, image = ?, location = ?, category = ?, updated_at = ? WHERE id = ?"
	_, err := r.db.ExecContext(
		r.ctx, query,
		listing.Title,
		listing.Description,
		listing.Price,
		listing.Image,
		listing.Location,
		listing.Category,
		time.Now().Format(time.RFC3339),
		listing.ID)
	if err != nil {
		return entity.Listing{}, err
	}
	return listing, nil
}

func (r *ListingRepository) DeleteListing(id string) error {
	query := "DELETE FROM listings WHERE id = ?"
	result, err := r.db.ExecContext(r.ctx, query, id)
	if err != nil {
		return err
	}
	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return err
	}
	if rowsAffected == 0 {
		return errors.New("listing not found")
	}
	return nil
}
