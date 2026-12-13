import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppProvider } from "../context/AppContext";
import ProfileSettings from "./ProfileSettings";

function renderProfileSettings() {
  return render(
    <AppProvider>
      <ProfileSettings />
    </AppProvider>
  );
}

describe("ProfileSettings", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("shows validation errors when submitting empty required fields", async () => {
    const user = userEvent.setup();
    renderProfileSettings();

    await user.click(screen.getByRole("button", { name: "Save profile" }));

    expect(
      screen.getByText("Enter at least 2 characters for your name.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Enter a valid email address.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Enter your course or degree name.")
    ).toBeInTheDocument();
  });

  test("saves a valid profile and shows confirmation toast", async () => {
    const user = userEvent.setup();
    renderProfileSettings();

    await user.type(screen.getByLabelText("Full name"), "Priya Nair");
    await user.type(
      screen.getByLabelText("Email address"),
      "priya@example.com"
    );
    await user.type(screen.getByLabelText("Course or degree"), "B.Tech IT");
    await user.type(screen.getByLabelText("Graduation year"), "2027");

    await user.click(screen.getByRole("button", { name: "Save profile" }));

    expect(
      screen.getByText("Your profile has been saved on this device.")
    ).toBeInTheDocument();

    const saved = JSON.parse(
      window.localStorage.getItem("placement-pro-profile")
    );
    expect(saved.fullName).toBe("Priya Nair");
  });

  test("opens reset confirmation modal and resets progress when confirmed", async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      "placement-pro-progress",
      JSON.stringify({ aptitudeAnswers: { "quant-1": 2 } })
    );

    renderProfileSettings();

    await user.click(screen.getByRole("button", { name: "Reset progress" }));
    expect(
      screen.getByRole("dialog", { name: "Reset all progress?" })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Yes, reset progress" })
    );

    expect(
      screen.getByText("Your saved preparation progress has been reset.")
    ).toBeInTheDocument();
  });
});
