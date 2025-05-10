import Card from "../UIElements/Card";
import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/auth-context";
import Modal from "../modal/Modal";
import "./AnimeCard.css";

const AnimeCard = (props) => {
  const auth = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);

  const showDeleteHandler = () => {
    setShowModal(true);
  };

  const cancelDeleteHandler = () => {
    setShowModal(false);
  };

  const confirmDeleteHandler = () => {
    props.onDelete(props.id);
    setShowModal(false);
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
                <strong>Synopsis :</strong>{" "}
                {props.synopsis.length > 100
                  ? props.synopsis.slice(0, 100) + "..."
                  : props.synopsis}
              </p>
            )}
          </div>

          {auth.isLoggedIn && (
            <div className="anime-item__actions">
              <Link to={`/animes/${props.id}`} className="button-edit">
                Voir
              </Link>
              <Link to={`/animes/edit/${props.id}`} className="button-edit">
                Modifier
              </Link>
              <button className="button-delete" onClick={showDeleteHandler}>
                Supprimer
              </button>
            </div>
          )}
        </Card>
      </li>
    </>
  );
};

export default AnimeCard;
