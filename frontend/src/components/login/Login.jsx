import { useState, useContext } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/auth-context";
import ModalMsgErreur from "../UIElements/ModalMsgErreur.jsx";
import Spinner from "../UIElements/LoadingSpinner";
import { useHttpClient } from "../../hooks/http-hook";
import { useTranslation } from "react-i18next";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const { isLoading, error, sendRequest, clearError } = useHttpClient();

  // State pour gérer les valeurs entrées par l'utilisateur
  const [enteredValues, setEnteredValues] = useState({
    username: "",
    password: "",
  });

  // Fonction pour gérer les changements d'input
  const handleInputChange = (identifier, value) => {
    setEnteredValues((prevValue) => ({
      ...prevValue,
      [identifier]: value,
    }));
  };

  // Fonction pour gérer la soumission du formulaire de connexion
  const authSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      const response = await sendRequest(
        `${import.meta.env.VITE_BACKEND_URL}users/login`,
        "POST",
        JSON.stringify(enteredValues),
        {
          Authorization: "Bearer " + auth.token,
        }
      );
      auth.login(response.userId, response.token); // on appelle la fonction login du contexte AuthContext avec les données de l'utilisateur
      navigate("/animes"); // Redirection vers la page des animes
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {isLoading && <Spinner />}
      <ModalMsgErreur message={error} onClose={clearError} />

      <form onSubmit={authSubmitHandler} className="login-form">
        <h2>{t("login")}</h2>

        <div className="control-row">
          <div className="control no-margin">
            <label htmlFor="username">{t("username")}</label>
            <input
              id="username"
              type="text"
              name="username"
              onChange={(e) => handleInputChange("username", e.target.value)}
              value={enteredValues.username}
              required
            />
          </div>

          <div className="control no-margin">
            <label htmlFor="password">{t("password")}</label>
            <input
              id="password"
              type="password"
              name="password"
              onChange={(e) => handleInputChange("password", e.target.value)}
              value={enteredValues.password}
              required
            />
          </div>
        </div>

        <p className="form-actions">
          <button className="button" type="submit">
            {t("loginFunction")}
          </button>
        </p>
      </form>
    </>
  );
}
