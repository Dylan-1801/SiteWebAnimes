import React from "react";
import "./ModalMessageErreur.css";

const ModalMessageErreur = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Erreur</h3>
        <p>{message}</p>
        <button onClick={onClose}>Fermer</button>
      </div>
    </div>
  );
};
export default ModalMessageErreur;
