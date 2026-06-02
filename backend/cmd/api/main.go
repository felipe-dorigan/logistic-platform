package main

import (
	"log"

	"logistic-platform-estudo/backend/internal/app"
)

func main() {
	if err := app.Run(); err != nil {
		log.Fatal(err)
	}
}
