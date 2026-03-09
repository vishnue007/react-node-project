import { render, screen } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import App from "./App";

globalThis.fetch = vi.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve([
        {
          id: 1,
          name: "John",
          phone: "9999999999",
          email: "john@test.com"
        }
      ])
  })
) as any;

describe("App", () => {
  test("renders user from API", async () => {
    render(<App />);

  expect(await screen.findByText("Name: John")).toBeInTheDocument();
  expect(await screen.findByText("Phone: 9999999999")).toBeInTheDocument();
  expect(await screen.findByText("Email: john@test.com")).toBeInTheDocument();

    // expect(user).toBeInTheDocument();
  });
});