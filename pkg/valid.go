package pkg

import (
	"errors"
	"myshoping/apps/api-gateway/entity"
)

func ValidateListing(listing entity.Listing) error {
	if listing.Title == "" {
		return errors.New("title is required")
	}
	if listing.Description == "" {
		return errors.New("description is required")
	}
	if listing.Price <= 0 {
		return errors.New("price is required")
	}
	return nil
}
