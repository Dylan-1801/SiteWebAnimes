import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddAnime.css";
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";
import ModalMessageErreur from "../components/UIElements/ModalMsgErreur";
import Spinner from "../components/UIElements/LoadingSpinner";
import AnimeForm from "../components/animeForm/AnimeForm";
import { useTranslation } from "react-i18next";

// Permet d'ajouter un nouvel anime
const AddAnime = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const { sendRequest } = useHttpClient();
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const clearError = () => setError(null);

  // Fonction pour gérer l'enregistrement d'un nouvel anime
  // lorsque l'utilisateur soumet le formulaire
  const handleSaveAnime = async (animeData) => {
    try {
      setIsLoading(true);
      await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}animes`,
        "POST",
        JSON.stringify(animeData),
        {
          "Content-Type": "application/json",
          Authorization: "Bearer " + auth.token,
        }
      );
      navigate("/animes");
    } catch (err) {
      setError(err.message || "Erreur lors de l'enregistrement.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="add-anime-container">
      <h2>{t("add_anime_title")}</h2>
      {isLoading && <Spinner />}
      <ModalMessageErreur message={error} onClose={clearError} />
      <AnimeForm onSaveAnime={handleSaveAnime} />
    </div>
  );
};

export default AddAnime;
