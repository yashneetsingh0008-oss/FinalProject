import { validateProfile } from "./validation";

describe("validateProfile", () => {
  const validProfile = {
    fullName: "Aarav Sharma",
    email: "aarav@example.com",
    course: "B.Tech CSE",
    graduationYear: "2027",
    dailyGoal: "45",
  };

  test("returns no errors for a valid profile", () => {
    expect(validateProfile(validProfile)).toEqual({});
  });

  test("rejects short fullName and invalid email", () => {
    const errors = validateProfile({
      ...validProfile,
      fullName: "A",
      email: "invalid-email",
    });

    expect(errors.fullName).toBe("Enter at least 2 characters for your name.");
    expect(errors.email).toBe("Enter a valid email address.");
  });

  test("rejects short course, out-of-range graduationYear, and invalid dailyGoal", () => {
    const errors = validateProfile({
      ...validProfile,
      course: "B",
      graduationYear: "2020",
      dailyGoal: "5",
    });

    expect(errors.course).toBe("Enter your course or degree name.");
    expect(errors.graduationYear).toBe(
      "Enter a graduation year from 2024 to 2035."
    );
    expect(errors.dailyGoal).toBe(
      "Choose a daily goal between 10 and 240 minutes."
    );
  });
});
