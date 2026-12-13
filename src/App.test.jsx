import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { AppProvider } from "./context/AppContext";

function renderApp(initialEntries = ["/"]) {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={initialEntries}>
        <App />
      </MemoryRouter>
    </AppProvider>
  );
}

describe("App routing and navigation", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("renders Dashboard home page and navigates to Aptitude and Progress pages", async () => {
    const user = userEvent.setup();
    renderApp(["/"]);

    expect(
      screen.getByRole("heading", {
        name: "Prepare with focus. Perform with confidence.",
      })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Aptitude" }));
    expect(
      await screen.findByRole(
        "heading",
        { name: "Aptitude Practice" },
        { timeout: 3000 }
      )
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Progress" }));
    expect(
      await screen.findByRole(
        "heading",
        { name: "Progress Dashboard" },
        { timeout: 3000 }
      )
    ).toBeInTheDocument();
  });

  test("renders 404 NotFound page for unknown routes", async () => {
    renderApp(["/unknown-route"]);

    expect(
      await screen.findByRole(
        "heading",
        { name: "Page not found" },
        { timeout: 3000 }
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Return to dashboard" })
    ).toHaveAttribute("href", "/");
  });
});
