import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import AnimeCard from "./AnimeCard";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../../context/auth-context";

// Mock de useTranslation
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key) => key, // renvoie juste la clé pour simplifier le test
  }),
}));

describe("Composant AnimeCard - test d'intégration", () => {
  const mockAnime = {
    id: "a1",
    title: "Naruto",
    imageUrl:
      "https://th.bing.com/th/id/OIP.P7kz7Pb7cHth7pvBh5OZKwHaEL?cb=iwp2&w=1197&h=675&rs=1&pid=ImgDetMain",
    synopsis: "Un ninja rêve de devenir Hokage",
    episodes: 720,
    studio: "Pierrot",
    year: 2002,
    rating: 4.8,
  };

  const mockAuthContext = {
    isLoggedIn: true,
    userId: "u1",
    token: "fake-token",
    login: vi.fn(),
    logout: vi.fn(),
  };

  it("affiche tous les éléments d'un anime non favori", () => {
    render(
      <AuthContext.Provider value={mockAuthContext}>
        <MemoryRouter>
          <AnimeCard {...mockAnime} isFavorite={false} />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    expect(screen.getByText("Naruto")).toBeInTheDocument();
    expect(screen.getByAltText("Naruto")).toHaveAttribute(
      "src",
      mockAnime.imageUrl
    );
    expect(screen.getByText("synopsisOnCard")).toBeInTheDocument(); // synopsis depuis {t("synopsisOnCard")}
    expect(screen.getByText(/favorites/i)).toBeInTheDocument(); // bouton "Ajouter aux favoris": on met /i/ pour ignorer l'emoji 🤍
    expect(screen.getByText("edit")).toBeInTheDocument(); // bouton modifier
    expect(screen.getByText("delete")).toBeInTheDocument(); // bouton supprimer
  });

  it("Affiche uniquement le bouton 'remove' pour un anime favori", () => {
    render(
      <AuthContext.Provider value={mockAuthContext}>
        <MemoryRouter>
          <AnimeCard {...mockAnime} isFavorite={true} onRemove={vi.fn()} />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    expect(screen.getByText("remove")).toBeInTheDocument();
    expect(screen.queryByText("edit")).not.toBeInTheDocument();
    expect(screen.queryByText("favorites")).not.toBeInTheDocument();
  });
});
