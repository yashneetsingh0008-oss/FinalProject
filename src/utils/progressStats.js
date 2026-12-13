import { aptitudeQuestions } from "../data/aptitudeQuestions";
import { codingQuestions } from "../data/codingQuestions";
import { interviewChecklist } from "../data/interviewPrepData";
import { technicalQuestions } from "../data/technicalQuestions";

export function getPercentage(current, total) {
  if (!total || total <= 0) {
    return 0;
  }

  return Math.round((current / total) * 100);
}

export function calculateProgressSummary(progress = {}) {
  const aptitudeAnswers = progress.aptitudeAnswers || {};
  const codingStatus = progress.codingStatus || {};
  const mockResults = progress.mockTestResults || [];

  const aptitudeAttempted = Object.keys(aptitudeAnswers).length;
  const aptitudeCorrect = aptitudeQuestions.filter(
    (question) => aptitudeAnswers[question.id] === question.correctAnswer
  ).length;

  const codingAttempted = Object.values(codingStatus).filter(
    (status) => status === "Attempted" || status === "Solved"
  ).length;

  const codingSolved = Object.values(codingStatus).filter(
    (status) => status === "Solved"
  ).length;

  const technicalReviewed = (progress.technicalReviewed || []).length;
  const interviewCompleted = (progress.interviewChecklist || []).length;

  const mockTestsCompleted = mockResults.length;
  const mockQuestionsAttempted = mockResults.reduce(
    (total, result) => total + (result.answeredCount || 0),
    0
  );
  const mockCorrect = mockResults.reduce(
    (total, result) => total + (result.score || 0),
    0
  );

  const totalAttempted =
    aptitudeAttempted +
    codingAttempted +
    technicalReviewed +
    mockQuestionsAttempted;

  const totalSolved = aptitudeCorrect + codingSolved + mockCorrect;

  const totalBookmarks =
    (progress.codingBookmarks || []).length +
    (progress.technicalBookmarks || []).length +
    (progress.interviewBookmarks || []).length;

  const aptitudeAccuracy = getPercentage(aptitudeCorrect, aptitudeAttempted);

  const mockAverage =
    mockResults.length === 0
      ? 0
      : Math.round(
          mockResults.reduce(
            (total, result) =>
              total + getPercentage(result.score, result.totalQuestions),
            0
          ) / mockResults.length
        );

  const topicProgress = [
    {
      label: "Aptitude Practice",
      topic: "Aptitude",
      detail: `${aptitudeAttempted} of ${aptitudeQuestions.length} attempted`,
      value: getPercentage(aptitudeAttempted, aptitudeQuestions.length),
    },
    {
      label: "Coding Practice",
      topic: "Coding",
      detail: `${codingSolved} of ${codingQuestions.length} solved`,
      value: getPercentage(codingSolved, codingQuestions.length),
    },
    {
      label: "Technical Interview",
      topic: "Technical Interview",
      detail: `${technicalReviewed} of ${technicalQuestions.length} reviewed`,
      value: getPercentage(technicalReviewed, technicalQuestions.length),
    },
    {
      label: "Interview Readiness",
      topic: "Interview Readiness",
      detail: `${interviewCompleted} of ${interviewChecklist.length} completed`,
      value: getPercentage(interviewCompleted, interviewChecklist.length),
    },
  ];

  return {
    aptitudeAttempted,
    aptitudeCorrect,
    aptitudeAccuracy,
    codingAttempted,
    codingSolved,
    technicalReviewed,
    interviewCompleted,
    mockTestsCompleted,
    mockQuestionsAttempted,
    mockCorrect,
    mockAverage,
    totalAttempted,
    totalSolved,
    totalBookmarks,
    topicProgress,
  };
}
