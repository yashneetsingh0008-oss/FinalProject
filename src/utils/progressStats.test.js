import { calculateProgressSummary, getPercentage } from "./progressStats";

describe("progressStats utilities", () => {
  test("getPercentage handles zero total and clamps rounding cleanly", () => {
    expect(getPercentage(3, 0)).toBe(0);
    expect(getPercentage(0, 10)).toBe(0);
    expect(getPercentage(2, 3)).toBe(67);
  });

  test("calculateProgressSummary returns zeroes for empty progress", () => {
    const summary = calculateProgressSummary({});

    expect(summary.totalAttempted).toBe(0);
    expect(summary.totalSolved).toBe(0);
    expect(summary.totalBookmarks).toBe(0);
    expect(summary.aptitudeAccuracy).toBe(0);
    expect(summary.mockAverage).toBe(0);
    expect(summary.topicProgress).toHaveLength(4);
  });

  test("calculateProgressSummary aggregates aptitude, coding, technical, and mock tests", () => {
    const summary = calculateProgressSummary({
      aptitudeAnswers: {
        "quant-1": 2,
        "quant-2": 0,
      },
      codingStatus: {
        "two-sum": "Solved",
        "valid-palindrome": "Attempted",
      },
      codingBookmarks: ["two-sum"],
      technicalReviewed: ["js-closures"],
      technicalBookmarks: ["js-closures", "react-hooks"],
      interviewChecklist: ["item-1"],
      interviewBookmarks: [],
      mockTestResults: [
        { testId: "mock-1", score: 4, totalQuestions: 5, answeredCount: 5 },
      ],
    });

    expect(summary.aptitudeAttempted).toBe(2);
    expect(summary.aptitudeCorrect).toBe(1);
    expect(summary.aptitudeAccuracy).toBe(50);
    expect(summary.codingAttempted).toBe(2);
    expect(summary.codingSolved).toBe(1);
    expect(summary.mockTestsCompleted).toBe(1);
    expect(summary.mockQuestionsAttempted).toBe(5);
    expect(summary.mockAverage).toBe(80);
    expect(summary.totalAttempted).toBe(10);
    expect(summary.totalSolved).toBe(6);
    expect(summary.totalBookmarks).toBe(3);
  });
});
