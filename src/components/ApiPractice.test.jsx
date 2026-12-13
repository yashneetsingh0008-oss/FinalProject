import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ApiPractice from "./ApiPractice";
import { fetchTriviaQuestions } from "../services/triviaApi";

jest.mock("../services/triviaApi", () => ({
  fetchTriviaQuestions: jest.fn(),
}));

const sampleBatch1 = [
  {
    id: "api-0-0",
    category: "Computer Science",
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Core Program Unit",
      "Central Power Unit",
      "Computer Personal Unit",
    ],
    correctAnswer: "Central Processing Unit",
  },
];

const sampleBatch2 = [
  {
    id: "api-1-0",
    category: "Computer Science",
    question: "What does RAM stand for?",
    options: [
      "Random Access Memory",
      "Read Access Memory",
      "Run Active Memory",
      "Rapid Allocation Memory",
    ],
    correctAnswer: "Random Access Memory",
  },
];

describe("ApiPractice", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders loading state then fetched questions and preserves answers on load more", async () => {
    fetchTriviaQuestions
      .mockResolvedValueOnce(sampleBatch1)
      .mockResolvedValueOnce(sampleBatch2);

    const user = userEvent.setup();
    render(<ApiPractice />);

    expect(
      screen.getByText("Loading bonus practice questions…")
    ).toBeInTheDocument();

    expect(
      await screen.findByText("What does CPU stand for?")
    ).toBeInTheDocument();

    const firstOption = screen.getByRole("button", {
      name: /Central Processing Unit/i,
    });
    await user.click(firstOption);
    expect(firstOption).toBeDisabled();

    await user.click(
      screen.getByRole("button", { name: "Load more questions" })
    );

    expect(
      await screen.findByText("What does RAM stand for?")
    ).toBeInTheDocument();
    expect(firstOption).toBeDisabled();
  });

  test("shows fallback questions on API error and recovers on retry", async () => {
    fetchTriviaQuestions
      .mockRejectedValueOnce(new Error("Network failure"))
      .mockResolvedValueOnce(sampleBatch1);

    const user = userEvent.setup();
    render(<ApiPractice />);

    expect(
      await screen.findByText(/Live questions are unavailable right now/i)
    ).toBeInTheDocument();
    expect(screen.getByText("What does HTTP stand for?")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Retry live questions" })
    );

    await waitFor(() => {
      expect(screen.getByText("What does CPU stand for?")).toBeInTheDocument();
    });
  });

  test("renders empty state when API returns zero questions", async () => {
    fetchTriviaQuestions.mockResolvedValueOnce([]);
    render(<ApiPractice />);

    expect(await screen.findByText("No questions returned")).toBeInTheDocument();
  });
});
