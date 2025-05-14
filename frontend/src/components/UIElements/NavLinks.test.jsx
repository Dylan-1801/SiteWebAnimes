import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import NavLinks from "./NavLinks";
import "@testing-library/jest-dom";
import { AuthContext } from "../../context/auth-context";
import { MemoryRouter } from "react-router-dom";

// Mock translation
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key) => key, // renvoie juste la clé pour simplifier le test
  }),
}));

describe("Composant NavLinks - test d'intégration", () => {
  it("affiche les bons liens quand l'utilisateur est déconnecté", () => {
    const auth = {
      isLoggedIn: false,
      login: vi.fn(),
      logout: vi.fn(),
      userId: null,
      token: null,
    };

    render(
      <AuthContext.Provider value={auth}>
        <MemoryRouter>
          <NavLinks />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    // Toujours visible
    expect(screen.getByText("animeLink")).toBeInTheDocument();

    // Visible quand déconnecté
    expect(screen.getByText("loginLink")).toBeInTheDocument();

    // Ne doivent pas apparaître quand l'utilisateur n'est pas connecté
    expect(screen.queryByText("favoritesLink")).not.toBeInTheDocument();
    expect(screen.queryByText("logoutLink")).not.toBeInTheDocument();
  });

  it("affiche les bons liens quand l'utilisateur est connecté", () => {
    const auth = {
      isLoggedIn: true,
      login: vi.fn(),
      logout: vi.fn(),
      userId: "u1",
      token: "abc",
    };

    render(
      <AuthContext.Provider value={auth}>
        <MemoryRouter>
          <NavLinks />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    // Visible en tout temps
    expect(screen.getByText("animeLink")).toBeInTheDocument();

    // Visible seulement quand l'utilisateur est connecté
    expect(screen.getByText("favoritesLink")).toBeInTheDocument();
    expect(screen.getByText("logoutLink")).toBeInTheDocument();

    // Ne doit pas apparaître quand l'utilisateur est connecté
    expect(screen.queryByText("loginLink")).not.toBeInTheDocument();
  });
});
