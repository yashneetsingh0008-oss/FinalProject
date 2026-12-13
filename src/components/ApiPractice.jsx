import { useEffect, useState } from "react";
import { fallbackTriviaQuestions } from "../data/fallbackTriviaQuestions";
import { fetchTriviaQuestions } from "../services/triviaApi";

function ApiPractice() {
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [usingFallback, setUsingFallback] = useState(false);
  const [requestState, setRequestState] = useState({ id: 0, append: false });

  useEffect(() => {
    const controller = new AbortController();

    async function loadQuestions() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const apiQuestions = await fetchTriviaQuestions({
          requestId: requestState.id,
          signal: controller.signal,
        });

        if (controller.signal.aborted) {
          return;
        }

        if (apiQuestions.length === 0) {
          if (!requestState.append) {
            setQuestions([]);
            setSelectedAnswers({});
          }
          setUsingFallback(false);
          return;
        }

        setQuestions((currentQuestions) =>
          requestState.append
            ? [...currentQuestions, ...apiQuestions]
            : apiQuestions
        );

        if (!requestState.append) {
          setSelectedAnswers({});
        }

        setUsingFallback(false);
      } catch (error) {
        if (error?.name === "AbortError" || controller.signal.aborted) {
          return;
        }

        if (requestState.append) {
          setErrorMessage(
            "Unable to load additional live questions right now. You can retry or continue with the loaded questions."
          );
          return;
        }

        setErrorMessage(
          "Live questions are unavailable right now. Showing local practice questions instead."
        );
        setQuestions(fallbackTriviaQuestions);
        setSelectedAnswers({});
        setUsingFallback(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadQuestions();

    return () => {
      controller.abort();
    };
  }, [requestState]);

  function retryLiveQuestions() {
    setRequestState((current) => ({ id: current.id + 1, append: false }));
  }

  function loadMoreQuestions() {
    setRequestState((current) => ({ id: current.id + 1, append: true }));
  }

  function selectAnswer(questionId, answer) {
    setSelectedAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: answer,
    }));
  }

  if (isLoading && questions.length === 0) {
    return (
      <section className="api-practice">
        <p className="api-status" role="status">
          Loading bonus practice questions…
        </p>
      </section>
    );
  }

  return (
    <section className="api-practice">
      <div className="company-list-heading">
        <div>
          <p className="eyebrow">OPTIONAL API PRACTICE</p>
          <h2>Bonus Knowledge Quiz</h2>
          <p>
            These general multiple-choice questions are fetched from an
            external service when available.
          </p>
        </div>
      </div>

      {errorMessage && (
        <div className="api-message" role="alert">
          <p>{errorMessage}</p>
          <button
            className="outline-button"
            onClick={retryLiveQuestions}
            type="button"
          >
            Retry live questions
          </button>
        </div>
      )}

      {usingFallback && (
        <p className="api-fallback-note">
          You are currently using the built-in fallback question set.
        </p>
      )}

      {!isLoading && questions.length === 0 ? (
        <div className="empty-state">
          <h3>No questions returned</h3>
          <p>The live quiz service returned an empty list. Try fetching again.</p>
          <button
            className="primary-button"
            onClick={retryLiveQuestions}
            type="button"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <div className="api-question-list">
            {questions.map((question, index) => {
              const selectedAnswer = selectedAnswers[question.id];
              const hasAnswered = selectedAnswer !== undefined;

              return (
                <article className="api-question-card" key={question.id}>
                  <p>
                    Question {index + 1} · {question.category}
                  </p>
                  <h3>{question.question}</h3>

                  <div className="answer-options">
                    {question.options.map((option, optionIndex) => {
                      const isCorrect = option === question.correctAnswer;
                      const isSelected = option === selectedAnswer;

                      const answerClass =
                        hasAnswered && isCorrect
                          ? "is-correct"
                          : hasAnswered && isSelected
                            ? "is-incorrect"
                            : "";

                      return (
                        <button
                          className={`answer-option ${answerClass}`}
                          disabled={hasAnswered}
                          key={option}
                          onClick={() => selectAnswer(question.id, option)}
                          type="button"
                        >
                          <span>{String.fromCharCode(65 + optionIndex)}</span>
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>

          <button
            className="outline-button load-more-button"
            disabled={isLoading || usingFallback}
            onClick={loadMoreQuestions}
            type="button"
          >
            {isLoading ? "Loading questions…" : "Load more questions"}
          </button>
        </>
      )}
    </section>
  );
}

export default ApiPractice;
