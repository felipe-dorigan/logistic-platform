package httpserver

import (
	"context"
	"errors"
	"log"
	"net/http"
)

type Server struct {
	logger *log.Logger
	mux    *http.ServeMux
	server *http.Server
	port   string
}

func New(port string, logger *log.Logger) *Server {
	mux := http.NewServeMux()
	handler := corsMiddleware(mux)

	return &Server{
		logger: logger,
		mux:    mux,
		server: &http.Server{
			Addr:    ":" + port,
			Handler: handler,
		},
		port: port,
	}
}

func (s *Server) RegisterRoutes(register func(mux *http.ServeMux)) {
	register(s.mux)
}

func (s *Server) Start() error {
	s.logger.Printf("HTTP server listening on :%s", s.port)

	err := s.server.ListenAndServe()
	if err != nil && !errors.Is(err, http.ErrServerClosed) {
		return err
	}

	return nil
}

func (s *Server) Shutdown(ctx context.Context) error {
	return s.server.Shutdown(ctx)
}

func corsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
		w.Header().Set("Vary", "Origin")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}

		next.ServeHTTP(w, r)
	})
}
