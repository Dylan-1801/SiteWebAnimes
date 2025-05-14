import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Login from "./Login";
import "@testing-library/jest-dom";
import { AuthContext } from "../../context/auth-context";
import { MemoryRouter } from "react-router-dom";

// Mock de useTranslation
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key) => key, // retourne seulement la clé pour simplifier le test
  }),
}));

describe("Composant Login - test unitaire", () => {
  it("rend correctement le formulaire avec champs et bouton pour se connecter", () => {
    const fakeAuth = {
      isLoggedIn: false,
      login: vi.fn(),
      logout: vi.fn(),
      userId: null,
      token: null,
    };

    render(
      <AuthContext.Provider value={fakeAuth}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    // Vérifie le titre, username. password, bouton
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "login"
    );

    // Vérifie le champ username
    expect(screen.getByLabelText("username")).toBeInTheDocument();

    // Vérifie le champ password
    expect(screen.getByLabelText("password")).toBeInTheDocument();

    // Vérifie le bouton
    expect(
      screen.getByRole("button", { name: "loginFunction" })
    ).toBeInTheDocument();
  });
});
