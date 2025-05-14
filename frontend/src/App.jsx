import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { useState, useCallback } from "react";
import RootLayout from "./Containers/Roots";
import ErrorPage from "./Containers/ErrorPage";
import Animes from "./Containers/Anime";
import AddAnime from "./Containers/AddAnime";
import UpdateAnime from "./Containers/UpdateAnime";
import Favoris from "./Containers/Favoris";
import Auth from "./Containers/Auth";
import { AuthContext } from "./context/auth-context";
import LanguageSwitcher from "./components/UIElements/LanguageSwitcher";

// Routes pour utilisateur connecté
const routerLogin = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/login", element: <Navigate to="/animes" replace /> },
      { index: true, element: <Animes /> },
      { path: "animes", element: <Animes /> },
      { path: "animes/add", element: <AddAnime /> },
      { path: "animes/edit/:id", element: <UpdateAnime /> },
      { path: "favoris", element: <Favoris /> },
    ],
  },
]);

// Routes pour utilisateur non connecté
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "", element: <Animes /> },
      { path: "animes", element: <Animes /> },
      { path: "/login", element: <Auth /> },
    ],
  },
]);

// App principal
const App = () => {
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);

  const login = useCallback((uid, token) => {
    setToken(token);
    setUserId(uid);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUserId(null);
  }, []);
  if (token !== null) {
    return (
      <AuthContext.Provider
        value={{
          isLoggedIn: true,
          token: token,
          userId: userId,
          login: login,
          logout: logout,
        }}
      >
        <div className="language-container">
          <LanguageSwitcher />
        </div>
        <RouterProvider router={routerLogin} />
      </AuthContext.Provider>
    );
  } else {
    return (
      <AuthContext.Provider
        value={{
          isLoggedIn: false,
          token: token,
          userId: userId,
          login: login,
          logout: logout,
        }}
      >
        <div className="language-container">
          <LanguageSwitcher />
        </div>
        <RouterProvider router={router} />
      </AuthContext.Provider>
    );
  }
};

export default App;
