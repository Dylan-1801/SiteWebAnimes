import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Card from "./Card";
import "@testing-library/jest-dom";

describe("Composant Card", () => {
  it("affiche le contenu enfant", () => {
    render(<Card>Contenu test</Card>);
    expect(screen.getByText("Contenu test")).toBeInTheDocument();
  });
});
