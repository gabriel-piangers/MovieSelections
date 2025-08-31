import { useNavigate } from "react-router-dom";

export function FavMovieCard({ movie, onRemove }) {
  const navigate = useNavigate();

  const handleDetails = () => {
    navigate(`/details?movieId=${movie.id}`);
  };

  return (
    <div className="fav-movie-card">
      {movie.poster_path ? (
        <img
          src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
          alt={movie.title}
          className="fav-movie-poster"
        />
      ) : (
        <div className="no-image">Sem imagem</div>
      )}
      <div className="fav-movie-info">
        <h3>{movie.title}</h3>
        <button className="details-fav-button" onClick={handleDetails}>
          Ver detalhes
        </button>
        <button
          className="remove-fav-button"
          onClick={() => onRemove(movie.id)}
        >
          Remover dos Favoritos
        </button>
      </div>
    </div>
  );
}
