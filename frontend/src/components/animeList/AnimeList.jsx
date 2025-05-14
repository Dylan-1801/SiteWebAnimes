import AnimeCard from "../animeCard/AnimeCard";
import Card from "../card/Card";
import { useContext } from "react";
import { AuthContext } from "../../context/auth-context";
import { Link } from "react-router-dom";
import "./AnimeList.css";

const AnimeList = (props) => {
  const auth = useContext(AuthContext);

  const deleteAnimeHandler = (animeId) => {
    props.onDelete(animeId);
  };

  if (!props.items || props.items.length === 0) {
    return (
      <div className="box">
        <Card>Aucun anime trouvé !</Card>
      </div>
    );
  }

  return (
    <div>
      {auth.isLoggedIn && !props.isFavorite && (
        <div className="box">
          <Link to="/animes/add" className="button-add">
            Ajouter un Anime
          </Link>
        </div>
      )}

      <ul className="anime-list">
        {props.items.map((anime) => (
          <AnimeCard
            key={anime.id}
            id={anime.id}
            imageUrl={anime.imageUrl}
            title={anime.title}
            studio={anime.studio}
            year={anime.year}
            rating={anime.rating}
            synopsis={anime.synopsis}
            onDelete={deleteAnimeHandler}
            onRemove={props.onRemove}
            isFavorite={props.isFavorite}
          />
        ))}
      </ul>
    </div>
  );
};

export default AnimeList;
