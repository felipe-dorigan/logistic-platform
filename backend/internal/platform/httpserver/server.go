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

	return &Server{
		logger: logger,
		mux:    mux,
		server: &http.Server{
			Addr:    ":" + port,
			Handler: mux,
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
