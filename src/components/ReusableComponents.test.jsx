import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ActivityPanel from "./ActivityPanel";
import FeatureCard from "./FeatureCard";
import FormField from "./FormField";
import ProgressBar from "./ProgressBar";

describe("Reusable UI components", () => {
  test("ProgressBar clamps width between 0% and 100%", () => {
    const { container, rerender } = render(<ProgressBar value={140} />);
    expect(container.querySelector(".topic-progress-fill")).toHaveStyle({
      width: "100%",
    });

    rerender(<ProgressBar value={-25} />);
    expect(container.querySelector(".topic-progress-fill")).toHaveStyle({
      width: "0%",
    });
  });

  test("FeatureCard renders a router link when path is provided and a button otherwise", () => {
    const { rerender } = render(
      <MemoryRouter>
        <FeatureCard
          actionLabel="Practice aptitude"
          description="Sharpen quantitative skills."
          icon="◈"
          path="/aptitude"
          title="Aptitude Practice"
        />
      </MemoryRouter>
    );

    const link = screen.getByRole("link", { name: /Practice aptitude/i });
    expect(link).toHaveAttribute("href", "/aptitude");

    rerender(
      <MemoryRouter>
        <FeatureCard
          actionLabel="Coming soon"
          description="Extra module"
          icon="*"
          title="Extra"
        />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("button", { name: /Coming soon/i })
    ).toBeInTheDocument();
  });

  test("FormField wires accessibility attributes and shows validation errors", () => {
    render(
      <FormField
        error="Enter a valid email address."
        id="email"
        label="Email address"
        onChange={() => {}}
        value="bad"
      />
    );

    const input = screen.getByLabelText("Email address");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", "email-error");
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
  });

  test("ActivityPanel renders items and links actionLabel when actionTo is set", () => {
    render(
      <MemoryRouter>
        <ActivityPanel
          actionLabel="View progress"
          actionTo="/progress"
          description="Recent activity"
          items={[
            {
              title: "Two Sum",
              meta: "Coding · Arrays",
              status: "Solved",
            },
          ]}
          title="Practice Activity"
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Two Sum")).toBeInTheDocument();
    expect(screen.getByText("Solved")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "View progress" })
    ).toHaveAttribute("href", "/progress");
  });
});
