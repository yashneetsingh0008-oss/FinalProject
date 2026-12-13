import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppProvider } from "../context/AppContext";
import AptitudePractice from "./AptitudePractice";

function renderAptitude() {
  return render(
    <AppProvider>
      <AptitudePractice />
    </AppProvider>
  );
}

describe("AptitudePractice", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("records answer selection, updates score, and shows explanation", async () => {
    const user = userEvent.setup();
    renderAptitude();

    expect(screen.getByText("Question 1 of 6")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /₹1,000/i }));

    expect(screen.getByText("Correct answer!")).toBeInTheDocument();
    expect(
      screen.getByText("correct out of 1 attempted")
    ).toBeInTheDocument();
  });

  test("filters questions by category", async () => {
    const user = userEvent.setup();
    renderAptitude();

    await user.click(
      screen.getByRole("button", { name: "Logical Reasoning" })
    );

    expect(screen.getByText("Question 1 of 2")).toBeInTheDocument();
    expect(
      screen.getByText(/Find the next number in the series/i)
    ).toBeInTheDocument();
  });
});
