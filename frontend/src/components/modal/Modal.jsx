import ReactDOM from "react-dom";
import "./Modal.css";
import Backdrop from "../UIElements/Backdrop";
import { useTranslation } from "react-i18next";

const Modal = ({ title, message, onConfirm, onCancel }) => {
  const { t } = useTranslation();
  return (
    <>
      <Backdrop onClick={onCancel} />
      {ReactDOM.createPortal(
        <div className="modal">
          <header className="modal__header">
            <h2>{title || t("confirm")}</h2>
          </header>
          <div className="modal__content">
            <p>{message || t("confirmMsg")}</p>
          </div>
          <footer className="modal__actions">
            <button className="button-cancel" onClick={onCancel}>
              {t("cancel")}
            </button>
            <button className="button-confirm" onClick={onConfirm}>
              {t("confirm")}
            </button>
          </footer>
        </div>,
        document.getElementById("dialog")
      )}
    </>
  );
};

export default Modal;
