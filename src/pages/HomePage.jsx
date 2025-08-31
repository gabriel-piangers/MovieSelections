import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import "../styles/HomePage.css";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useFavorites } from "../contexts/FavoritesPorvider";
import { FaStar, FaRegStar } from "react-icons/fa6";

export function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const actualPage = searchParams.get("page") || "1";
  const [movieList, setMovieList] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState({ status: false, msg: "" });
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const getPopular = async () => {
      setLoading(true);
      try {
        const searchParams = new URLSearchParams(location.search);
        const searchQuery = searchParams.get("search");
        const searchPage = searchParams.get("page") || 1;
        let response = null;
        // Fetch dos filmes buscados
        if (searchQuery) {
          response = await fetch(
            `${
              import.meta.env.VITE_API_URL
            }/search/movie?query=${searchQuery}&include_adult=false&language=pt-BR&page=${searchPage}`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
                Accept: "application/json",
              },
            }
          );
        } else {
          // Fetch dos filmes populares
          response = await fetch(
            `${
              import.meta.env.VITE_API_URL
            }/discover/movie?include_adult=false&include_video=false&language=pt-BR&page=${searchPage}&sort_by=popularity.desc`,
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
                Accept: "application/json",
              },
            }
          );
        }
        if (!response) {
          setError({ status: true, msg: "Falha ao comunicar com a API" });
          setMovieList([]);
          return;
        }
        const data = await response.json();

        if (data) {
          console.log(data);
          setMovieList(data.results);
          setTotalPages(data.total_pages);
          setError({ status: false });
        } else {
          setError({ status: true, msg: "Erro ao comunicar com a API" });
        }
      } catch (error) {
        console.log(error);
        setError({ status: true, msg: error });
      } finally {
        setLoading(false);
      }
    };

    getPopular();
  }, [location]);

  if (loading) {
    return (
      <>
        <h1>Carregando...</h1>
      </>
    );
  } else if (error.status) {
    return (
      <>
        <h1>{error.msg}</h1>
      </>
    );
  } else {
    return (
      <>
        <Header />

        {movieList.length === 0 ? (
          <section className="std-section">
            <h2 className="home-not-found">Nenhum filme encontrado!</h2>
          </section>
        ) : (
          <section className="std-section">
            <div className="home-movies-grid">
              {movieList.map((movie) => {
                return (
                  <div className="movie-card" key={movie.id}>
                    <img
                      src={`${import.meta.env.VITE_IMAGE_BASE_URL}/w500/${
                        movie.poster_path
                      }`}
                      alt={`${movie.title} poster`}
                      className="movie-card-poster"
                    />
                    <h2 className="movie-card-title">{movie.title}</h2>
                    <div className="flex">
                      <button
                        className="movie-card-button"
                        onClick={() => navigate(`/details?movieId=${movie.id}`)}
                      >
                        Ver detalhes
                      </button>
                      {isFavorite(movie.id) ? (
                        <button
                          className="movie-card-favorite"
                          onClick={() => removeFavorite(movie.id)}
                        >
                          <FaStar />
                        </button>
                      ) : (
                        <button
                          className="movie-card-unfavorite"
                          onClick={() => addFavorite(movie)}
                        >
                          <FaRegStar />
                        </button>
                      )}
                    </div>
                    <p className="movie-card-grade">
                      Nota: {movie.vote_average}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="pagination">
              {Array.from(
                { length: Math.min(totalPages, 10) },
                (_, index) => index + 1
              ).map((it) => {
                const page =
                        actualPage === "1" ? it : it + parseInt(actualPage) - 2;
                if (page > totalPages) return null;
                return (
                  <button
                    key={it}
                    className={`pagination-btn ${
                      actualPage == page
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      const searchParams = new URLSearchParams(location.search);
                      
                      searchParams.set("page", page);
                      navigate({
                        pathname: location.pathname,
                        search: searchParams.toString(),
                      });
                    }}
                  >
                    {page}
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </>
    );
  }
}
