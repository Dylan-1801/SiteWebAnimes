import { useEffect, useState } from "react";
import AnimeList from "../components/animeList/AnimeList";
import ModalMessageErreur from "../components/UIElements/ModalMessageErreur";
import Spinner from "../components/UIElements/LoadingSpinner";

const Animes = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadedAnimes, setLoadedAnimes] = useState([]);

  useEffect(() => {
    const fetchAnimes = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("http://localhost:5000/api/animes");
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

  const clearError = () => {
    setError(null);
  };

  const handleDeleteAnime = (animeId) => {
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
