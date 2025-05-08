import ReactDOM from "react-dom";
import "./Modal.css";
import Backdrop from "../UIElements/Backdrop";

const Modal = ({ title, message, onConfirm, onCancel }) => {
  return (
    <>
      <Backdrop onClick={onCancel} />
      {ReactDOM.createPortal(
        <div className="modal">
          <header className="modal__header">
            <h2>{title}</h2>
          </header>
          <div className="modal__content">
            <p>{message}</p>
          </div>
          <footer className="modal__actions">
            <button className="button-cancel" onClick={onCancel}>
              Annuler
            </button>
            <button className="button-confirm" onClick={onConfirm}>
              Confirmer
            </button>
          </footer>
        </div>,
        document.getElementById("dialog")
      )}
    </>
  );
};

export default Modal;
