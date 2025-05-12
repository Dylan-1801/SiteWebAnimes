import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/auth-context";
import "./NavLinks.css";

const NavLinks = () => {
  const auth = useContext(AuthContext);

  return (
    <ul className="nav-links">
      <li>
        <NavLink to="/animes">ANIMES</NavLink>
      </li>

      {auth.isLoggedIn && (
        <li>
          <NavLink to="/favoris">FAVORIS</NavLink>
        </li>
      )}

      {!auth.isLoggedIn && (
        <li>
          <NavLink to="/login">CONNEXION</NavLink>
        </li>
      )}

      {auth.isLoggedIn && (
        <li>
          <button onClick={auth.logout} className="nav-links__logout">
            DÉCONNEXION
          </button>
        </li>
      )}
    </ul>
  );
};

export default NavLinks;
