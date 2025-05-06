import { useState, useContext } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/auth-context";
import ModalMsgErreur from "../UIElements/ModalMsgErreur.jsx";
import Spinner from "../UIElements/LoadingSpinner";
import { useHttpClient } from "../../hooks/http-hook";

export default function Login() {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);

  const { isLoading, error, sendRequest, clearError } = useHttpClient();

  // Garder en mémoire les valeurs entrées par l'utilisateur
  const [enteredValues, setEnteredValues] = useState({
    username: "",
    password: "",
  });

  // Fonction pour modifier les valeurs entrées par l'utilisateur utiilisée à chaque frappe sur le champ de texte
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
        "http://localhost:5000/api/users/login",
        "POST",
        JSON.stringify(enteredValues),
        {
          "Content-Type": "application/json",
        }
      );
      auth.login(response.userId, response.token);
      navigate("/animes");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div>
        {isLoading && <Spinner />}
        <ModalMsgErreur message={error} onClose={() => clearError()} />
      </div>
      <form onSubmit={authSubmitHandler} className="login-form">
        <h2>Connexion</h2>

        <div className="control-row">
          <div className="control no-margin">
            <label htmlFor="email">Nom d'utilisateur</label>
            <input
              id="username"
              type="username"
              name="username"
              onChange={(event) =>
                handleInputChange("username", event.target.value)
              }
              value={enteredValues.username}
              required
            />
          </div>

          <div className="control no-margin">
            <label htmlFor="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              name="password"
              onChange={(event) =>
                handleInputChange("password", event.target.value)
              }
              value={enteredValues.password}
              required
            />
          </div>
        </div>

        <p className="form-actions">
          <button className="button" type="submit">
            Se connecter
          </button>
          <Link to="/register">
            <button type="button" className="button button-flat">
              S'inscrire
            </button>
          </Link>
        </p>
      </form>
    </>
  );
}
