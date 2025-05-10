import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useHttpClient } from "../hooks/http-hook";
import Spinner from "../components/UIElements/LoadingSpinner";
import ModalMessageErreur from "../components/UIElements/ModalMessageErreur";
import AnimeList from "../components/animeList/AnimeList";

const Favoris = () => {
  const auth = useContext(AuthContext);
  const { isLoading, error, sendRequest, clearError } = useHttpClient();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const responseData = await sendRequest(
          `http://localhost:5000/api/users/${auth.userId}/favoris`,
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

  return (
    <>
      {isLoading && <Spinner />}
      <ModalMessageErreur message={error} onClose={clearError} />
      <AnimeList items={favorites} />
    </>
  );
};

export default Favoris;
