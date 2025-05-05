import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { useState, useCallback } from "react";
import RootLayout from "./Containers/RootLayout";
import ErrorPage from "./Containers/ErrorPage";
import Animes from "./Containers/Animes";
import AddAnime from "./Containers/AddAnime";
import Register from "./Containers/Register";
import Profil from "./Containers/Profil";
import Favoris from "./Containers/Favoris";
import Auth from "./Containers/Auth";
import { AuthContext } from "./context/AuthContext";

// Routes pour utilisateur connecté
const routerLogin = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/auth", element: <Navigate to="/animes" replace /> },
      { index: true, element: <Animes /> },
      { path: "animes", element: <Animes /> },
      { path: "animes/add", element: <AddAnime /> },
      { path: "profil", element: <Profil /> },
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
      { index: true, element: <Navigate to="/auth" replace /> },
      { path: "/auth", element: <Auth /> },
      { path: "/register", element: <Register /> },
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
        <RouterProvider router={router} />
      </AuthContext.Provider>
    );
  }
};

export default App;
