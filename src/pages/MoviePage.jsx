import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { useSearchParams } from "react-router-dom";
import { useFavorites } from "../contexts/FavoritesPorvider";
import "../styles/MoviePage.css";

export function MoviePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [movieDetails, setMovieDetails] = useState({});
  const [searchParams] = useSearchParams();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const getMovieDetails = async (movieID) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/movie/${movieID}?language=pt-BR`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
            Accept: "application/json",
          },
        }
      );

      const data = await response.json();

      if (data) {
        setMovieDetails(data);
        setLoading(false);
      } else {
        setError(true);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      setError(true);
      console.error("Erro ao buscar detalhes do filme:", error);

    } 
  };

  useEffect(() => {
    const movieId = searchParams.get("movieId");
    getMovieDetails(movieId);
  }, []);

  if (loading) {
    return (
      <>
        <h1>Carregando</h1>
      </>
    );
  } else if (error) {
    return (
      <>
        <h1>Ocorreu um erro ao carregar os dados do filme.</h1>
      </>
    );
  } else {
    return (
      <>
        <Header />
        <section className="movie-section">
          <h2 className="movie-title">{movieDetails.title}</h2>
          <div className="movie-details-container">
            <div className="movie-section-left">
              <img
                src={`${import.meta.env.VITE_IMAGE_BASE_URL}/w500/${
                  movieDetails.poster_path
                }`}
                alt="poster do filme"
                className="movie-poster"
              />

              <p className="movie-grade">
                Nota:{" "}
                <span className="movie-grade-span">
                  {movieDetails.vote_average}
                </span>
              </p>

              {isFavorite(movieDetails.id) ? (
                <button
                  className="movie-fav-btn movie-fav-btn-remove"
                  onClick={() => removeFavorite(movieDetails.id)}
                >
                  Remover dos Favoritos
                </button>
              ) : (
                <button
                  className="movie-fav-btn movie-fav-btn-add"
                  onClick={() => addFavorite(movieDetails)}
                >
                  Adicionar aos Favoritos
                </button>
              )}
            </div>

            <div className="movie-section-right">
              <p className="movie-overview">{movieDetails.overview}</p>

              <div className="movie-genres-list">
                {movieDetails.genres &&
                  movieDetails.genres.map((genre) => (
                    <span key={genre.id} className="movie-genre-card">
                      {genre.name}
                    </span>
                  ))}
              </div>
              <div className="flex">
                <p className="movie-date">{movieDetails.release_date.split("-").reverse().join("/")}</p>
                <p className="movie-runtime">
                  Duração: {movieDetails.runtime} minutos
                </p>
              </div>

              <div className="movie-companies-grid">
                {movieDetails.production_companies &&
                  movieDetails.production_companies.map((company) => (
                    <div key={company.id} className="movie-company-card">
                      <img
                        src={
                          company.logo_path
                            ? `${import.meta.env.VITE_IMAGE_BASE_URL}/w200/${
                                company.logo_path
                              }`
                            : "https://via.placeholder.com/70x70/414040/ffffff?text=No+Logo"
                        }
                        alt="Logo da Empresa"
                      />
                      <p className="movie-company-name">{company.name}</p>
                      <p className="movie-company-country">
                        {company.origin_country}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }
}
