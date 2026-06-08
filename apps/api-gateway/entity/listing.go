package entity

type Listing struct {
	ID        string `json:"id"`
	Title     string `json:"title"`
	Description string `json:"description"`
	Price     int    `json:"price"`
	Image     string `json:"image"`
	Location  string `json:"location"`
	Category  string `json:"category"`
	CreatedAt string `json:"created_at"`
	UpdatedAt string `json:"updated_at"`
}