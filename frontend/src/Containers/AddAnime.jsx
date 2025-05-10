import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddAnime.css";
import { AuthContext } from "../context/auth-context";
import { useHttpClient } from "../hooks/http-hook";
import ModalMessageErreur from "../components/UIElements/ModalMessageErreur";
import Spinner from "../components/UIElements/LoadingSpinner";
import AnimeForm from "../components/animeForm/AnimeForm";

const AddAnime = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const { sendRequest } = useHttpClient();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const clearError = () => setError(null);

  const handleSaveAnime = async (animeData) => {
    try {
      setIsLoading(true);
      await sendRequest(
        "http://localhost:5000/api/animes",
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
      <h2>Ajouter un Anime</h2>
      {isLoading && <Spinner />}
      <ModalMessageErreur message={error} onClose={clearError} />
      <AnimeForm onSaveAnime={handleSaveAnime} />
    </div>
  );
};

export default AddAnime;
