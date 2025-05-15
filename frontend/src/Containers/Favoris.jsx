import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";
import Spinner from "../components/UIElements/LoadingSpinner";
import ModalMessageErreur from "../components/UIElements/ModalMsgErreur";
import AnimeList from "../components/animeList/AnimeList";

const Favoris = () => {
  const auth = useContext(AuthContext);
  const { isLoading, error, sendRequest, clearError } = useHttpClient();
  const [favorites, setFavorites] = useState([]);
  const [messageConfirmation, setMessageConfirmation] = useState(null);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const responseData = await sendRequest(
          `${import.meta.env.VITE_BACKEND_URL}users/${auth.userId}/favoris`,
          "GET",
          null,
          {
            Authorization: "Bearer " + auth.token,
          }
        );
        setFavorites(responseData.favorites);
      } catch (err) {
        console.error("Erreur lors du chargement des favoris :", err);
      }
    };

    fetchFavorites();
  }, [sendRequest, auth.userId, auth.token]);

  const handleRemove = async (animeId) => {
    try {
      await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}users/${
          auth.userId
        }/favoris/${animeId}`,
        "DELETE",
        null,
        {
          Authorization: "Bearer " + auth.token,
        }
      );

      setFavorites((prevFavorites) =>
        prevFavorites.filter((anime) => anime.id !== animeId)
      );

      // Afficher message temporaire
      setMessageConfirmation("Anime retiré des favoris.");
      // Masquer le message après 3 secondes
      setTimeout(() => {
        setMessageConfirmation(null);
      }, 3000);
    } catch (err) {
      console.error("Erreur lors du retrait du favori :", err);
    }
  };

  return (
    <>
      {isLoading && <Spinner />}
      <ModalMessageErreur message={error} onClose={clearError} />
      {messageConfirmation && (
        <div className="confirmation-message">{messageConfirmation}</div>
      )}
      <AnimeList items={favorites} onRemove={handleRemove} isFavorite={true} />
    </>
  );
};

export default Favoris;
