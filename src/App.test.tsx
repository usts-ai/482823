import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("rend le nom du projet", () => {
  render(<App />);
  const elements = screen.getAllByText(/Atelier Flux/i);
  expect(elements.length).toBeGreaterThan(0);
});
