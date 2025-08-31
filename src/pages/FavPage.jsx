import { Header } from "../components/Header";
import { useFavorites } from "../contexts/FavoritesPorvider";
import { FavMovieCard } from "../components/FavMovieCard";
import "../styles/FavPage.css";

export function FavPage() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <>
      <Header />
      <div className="fav-page-container">
        <h1>Filmes Favoritos</h1>
        {favorites.length === 0 ? (
          <p>Nenhum filme adicionado aos favoritos.</p>
        ) : (
          <div className="fav-movie-list">
            {favorites.map((movie) => (
              <FavMovieCard
                key={movie.id}
                movie={movie}
                onRemove={removeFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
