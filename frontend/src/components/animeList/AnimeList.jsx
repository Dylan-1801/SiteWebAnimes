import AnimeCard from "../animeCard/AnimeCard";
import Card from "../card/Card";
import { useContext } from "react";
import { AuthContext } from "../../context/auth-context";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./AnimeList.css";

const AnimeList = (props) => {
  const auth = useContext(AuthContext);
  const { t } = useTranslation();

  // Fonction pour gérer la suppression d'un anime
  // Cette fonction est appelée lorsque l'utilisateur clique sur le bouton de suppression
  const deleteAnimeHandler = (animeId) => {
    props.onDelete(animeId);
  };
  // S'il n'y a pas d'animes à afficher, on affiche un message
  // Sinon, on affiche la liste des animes
  if (!props.items || props.items.length === 0) {
    return (
      <div className="box">
        <Card>{t("no_anime_found")}</Card>
      </div>
    );
  }

  return (
    <div>
      {auth.isLoggedIn && !props.isFavorite && (
        <div className="box">
          <Link to="/animes/add" className="button-add">
            {t("add_anime")}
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
            episodes={anime.episodes}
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
