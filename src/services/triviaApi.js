const DEFAULT_TRIVIA_API_URL =
  "https://opentdb.com/api.php?amount=5&type=multiple";

function getTriviaApiUrl() {
  return import.meta.env?.VITE_TRIVIA_API_URL || DEFAULT_TRIVIA_API_URL;
}

export function decodeHtml(value) {
  if (typeof document === "undefined") {
    return value;
  }

  const textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

export async function fetchTriviaQuestions({ requestId = 0, signal } = {}) {
  const response = await fetch(getTriviaApiUrl(), { signal });

  if (!response.ok) {
    throw new Error("The question service did not respond successfully.");
  }

  const data = await response.json();

  if (data.response_code !== 0 || !Array.isArray(data.results)) {
    throw new Error("The question service did not return questions.");
  }

  return data.results.map((item, index) => {
    const correctAnswer = decodeHtml(item.correct_answer);

    return {
      id: `api-${requestId}-${index}`,
      category: decodeHtml(item.category),
      question: decodeHtml(item.question),
      options: [
        ...item.incorrect_answers.map((answer) => decodeHtml(answer)),
        correctAnswer,
      ].sort(() => Math.random() - 0.5),
      correctAnswer,
    };
  });
}
