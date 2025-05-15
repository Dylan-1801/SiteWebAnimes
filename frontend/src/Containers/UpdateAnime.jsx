import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";

import AnimeForm from "../components/animeForm/AnimeForm";
import { useHttpClient } from "../hooks/http-hook";
import { AuthContext } from "../context/auth-context";
import Spinner from "../components/UIElements/LoadingSpinner";
import ModalMessageErreur from "../components/UIElements/ModalMsgErreur";

export default function UpdateAnime() {
  const { id } = useParams();
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const { sendRequest, isLoading, error, clearError } = useHttpClient();
  const [animeSelected, setAnimeSelected] = useState(null);

  // Charger les données de l'anime à modifier
  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const responseData = await sendRequest(
          `${import.meta.env.VITE_BACKEND_URL}animes/${id}`
        );
        setAnimeSelected(responseData.anime);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAnime();
  }, [id, sendRequest]);

  // Soumission du formulaire de mise à jour
  const handleUpdateAnime = async (updatedAnime) => {
    try {
      await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}animes/${id}`,
        "PATCH",
        JSON.stringify(updatedAnime),
        {
          "Content-Type": "application/json",
          Authorization: "Bearer " + auth.token,
        }
      );
      navigate("/animes");
    } catch (err) {
      console.error(err);
    }
  };

  // si aucun anime est trouvé
  if (!animeSelected && !isLoading && !error) {
    return (
      <div className="center">
        <h2>Impossible de trouver l'anime demandé.</h2>
      </div>
    );
  }

  return (
    <>
      {isLoading && <Spinner />}
      <ModalMessageErreur message={error} onClose={clearError} />
      {animeSelected && (
        <AnimeForm onSaveAnime={handleUpdateAnime} animes={[animeSelected]} />
      )}
    </>
  );
}
