import { useEffect, useState } from "react";
import AnimeList from "../components/animeList/AnimeList";
import ModalMessageErreur from "../components/UIElements/ModalMsgErreur";
import Spinner from "../components/UIElements/LoadingSpinner";

// Permet d'afficher la liste des animes
const Animes = () => {
  // State pour gérer le chargement, les erreurs et les animes chargés
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadedAnimes, setLoadedAnimes] = useState([]);

  // Fonction pour récupérer la liste des animes depuis l'API
  // useEffect est utilisé pour effectuer une requête HTTP lorsque le composant est monté
  useEffect(() => {
    const fetchAnimes = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          import.meta.env.VITE_BACKEND_URL + "animes/"
        );
        const responseData = await response.json();

        if (!response.ok) {
          throw new Error(responseData.message || "Une erreur est survenue.");
        }

        setLoadedAnimes(responseData.animes);
      } catch (err) {
        setError(err.message || "Une erreur est survenue, essayez plus tard.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnimes();
  }, []);

  // Fonction pour gérer la fermeture de la modale d'erreur
  const clearError = () => {
    setError(null);
  };

  // Fonction pour gérer la suppression d'un anime
  const handleDeleteAnime = (animeId) => {
    // si l'utilisateur confirme la suppression, on supprime l'anime
    // sinon on ne fait rien
    setLoadedAnimes((prev) => prev.filter((anime) => anime.id !== animeId));
  };

  return (
    <>
      {isLoading && <Spinner />}
      <ModalMessageErreur message={error} onClose={clearError} />
      {!isLoading && (
        <AnimeList items={loadedAnimes} onDelete={handleDeleteAnime} />
      )}
    </>
  );
};

export default Animes;
