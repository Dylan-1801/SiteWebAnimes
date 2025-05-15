import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/auth-context";
import "./NavLinks.css";
import { useTranslation } from "react-i18next";

// affoche les liens de navigation et dirige vers les pages correspondantes
// on utilise le contexte AuthContext pour savoir si l'utilisateur est connecté ou non
const NavLinks = () => {
  const auth = useContext(AuthContext);
  const { t } = useTranslation();

  return (
    <ul className="nav-links">
      <li>
        <NavLink to="/animes">{t("animeLink")}</NavLink>
      </li>

      {auth.isLoggedIn && (
        <li>
          <NavLink to="/favoris">{t("favoritesLink")}</NavLink>
        </li>
      )}

      {!auth.isLoggedIn && (
        <li>
          <NavLink to="/login">{t("loginLink")}</NavLink>
        </li>
      )}

      {auth.isLoggedIn && (
        <li>
          <button onClick={auth.logout} className="nav-links__logout">
            {t("logoutLink")}
          </button>
        </li>
      )}
    </ul>
  );
};

export default NavLinks;
