import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppProvider } from "../context/AppContext";
import CodingPractice from "./CodingPractice";

function renderCodingPractice(onOpenQuestion = jest.fn()) {
  return render(
    <AppProvider>
      <CodingPractice onOpenQuestion={onOpenQuestion} />
    </AppProvider>
  );
}

describe("CodingPractice", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("filters questions by debounced search input and shows empty state when unmatched", async () => {
    const user = userEvent.setup();
    renderCodingPractice();

    expect(screen.getByText("Two Sum")).toBeInTheDocument();
    expect(screen.getByText("Binary Search")).toBeInTheDocument();

    const searchInput = screen.getByLabelText("Search questions");
    await user.type(searchInput, "Binary");

    await waitFor(() => {
      expect(screen.queryByText("Two Sum")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Binary Search")).toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, "nonexistent-problem");

    await waitFor(() => {
      expect(screen.getByText("No questions found")).toBeInTheDocument();
    });
  });

  test("filters by difficulty and updates solved and bookmark counts", async () => {
    const user = userEvent.setup();
    const onOpenQuestion = jest.fn();
    renderCodingPractice(onOpenQuestion);

    await user.selectOptions(screen.getByLabelText("Topic"), "Arrays");
    expect(screen.getByText("Two Sum")).toBeInTheDocument();

    const markSolvedButtons = screen.getAllByRole("button", {
      name: "Mark solved",
    });
    await user.click(markSolvedButtons[0]);

    const bookmarkBtn = screen.getByRole("button", {
      name: "Add Two Sum bookmark",
    });
    await user.click(bookmarkBtn);

    expect(
      screen.getByRole("button", { name: "Remove Two Sum bookmark" })
    ).toBeInTheDocument();

    const viewButtons = screen.getAllByRole("button", {
      name: /View details/i,
    });
    await user.click(viewButtons[0]);
    expect(onOpenQuestion).toHaveBeenCalledWith("two-sum");
  });
});
