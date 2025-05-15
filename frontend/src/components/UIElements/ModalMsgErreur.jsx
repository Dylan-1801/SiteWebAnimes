import "./ModalMsgErreur.css";

// affiche un message d'erreur dans une modale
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
