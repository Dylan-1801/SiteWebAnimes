import Card from "../card/Card";
import { Link } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/auth-context";
import Modal from "../modal/Modal";
import "./AnimeCard.css";
import { useHttpClient } from "../../hooks/http-hook";

const AnimeCard = (props) => {
  const auth = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const { sendRequest } = useHttpClient();

  useEffect(() => {
    // Si la prop "favorites" contient cet anime, marquer comme favori
    if (props.favorites && props.favorites.includes(props.id)) {
      setIsFavorite(true);
    }
  }, [props.favorites, props.id]);

  const ajouterAuxFavoris = async () => {
    try {
      await sendRequest(
        `http://localhost:5000/api/users/${auth.userId}/favoris/${props.id}`,
        "POST",
        null,
        {
          Authorization: "Bearer " + auth.token,
        }
      );
      setIsFavorite(true);
    } catch (err) {
      console.error("Erreur lors de l'ajout aux favoris", err);
    }
  };

  const retirerDesFavoris = async () => {
    try {
      await sendRequest(
        `http://localhost:5000/api/users/${auth.userId}/favoris/${props.id}`,
        "DELETE",
        null,
        {
          Authorization: "Bearer " + auth.token,
        }
      );
      setIsFavorite(false);
    } catch (err) {
      console.error("Erreur lors du retrait des favoris", err);
    }
  };

  const showDeleteHandler = () => {
    setShowModal(true);
  };

  const cancelDeleteHandler = () => {
    setShowModal(false);
  };

  const confirmDeleteHandler = async () => {
    try {
      await sendRequest(
        `http://localhost:5000/api/animes/${props.id}`,
        "DELETE",
        null,
        {
          Authorization: "Bearer " + auth.token,
        }
      );

      props.onDelete(props.id); // si la suppression est réussie, supprimer cote client
      setShowModal(false);
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
    }
  };

  return (
    <>
      {showModal && (
        <Modal
          title="Supprimer l'anime"
          message="Êtes-vous sûr de vouloir supprimer cet anime ? Cette action est irréversible."
          onConfirm={confirmDeleteHandler}
          onCancel={cancelDeleteHandler}
        />
      )}

      <li className="anime-item">
        <Card className="anime-item__content">
          <div className="anime-item__image">
            <img src={props.imageUrl} alt={props.title} />
          </div>
          <div className="anime-item__info">
            <h3>{props.title}</h3>
            <p>
              <strong>Studio :</strong> {props.studio}
            </p>
            <p>
              <strong>Année :</strong> {props.year}
            </p>
            <p>
              <strong>Note :</strong> {props.rating} / 5
            </p>
            {props.synopsis && (
              <p className="anime-synopsis">
                <strong>Synopsis :</strong> {props.synopsis}
              </p>
            )}
          </div>

          {auth.isLoggedIn && (
            <div className="anime-item__actions">
              {props.isFavorite ? (
                <button
                  className="button-delete"
                  onClick={() => props.onRemove(props.id)}
                >
                  Retirer
                </button>
              ) : (
                <>
                  <Link to={`/animes/edit/${props.id}`} className="button-edit">
                    Modifier
                  </Link>

                  <button className="button-delete" onClick={showDeleteHandler}>
                    Supprimer
                  </button>

                  <button
                    className={`button-favorite ${
                      isFavorite ? "favori-actif" : ""
                    }`}
                    onClick={isFavorite ? retirerDesFavoris : ajouterAuxFavoris}
                  >
                    {isFavorite ? "❤️ Retirer" : "🤍 Favori"}
                  </button>
                </>
              )}
            </div>
          )}
        </Card>
      </li>
    </>
  );
};

export default AnimeCard;
