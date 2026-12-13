import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import ProgressBar from "./ProgressBar";
import { calculateProgressSummary } from "../utils/progressStats";

function ProgressDashboard() {
  const { progress } = useAppContext();

  const {
    totalAttempted,
    totalSolved,
    totalBookmarks,
    aptitudeAccuracy,
    codingSolved,
    mockTestsCompleted,
    mockAverage,
    topicProgress,
  } = useMemo(() => calculateProgressSummary(progress), [progress]);

  return (
    <section className="progress-dashboard">
      <div className="company-list-heading">
        <div>
          <p className="eyebrow">YOUR LEARNING ACTIVITY</p>
          <h2>Progress Dashboard</h2>
          <p>
            This dashboard uses the practice activity saved locally in your
            browser.
          </p>
        </div>
      </div>

      <div className="progress-stats-grid">
        <article>
          <strong>{totalAttempted}</strong>
          <span>Questions attempted</span>
        </article>

        <article>
          <strong>{totalSolved}</strong>
          <span>Correct or solved</span>
        </article>

        <article>
          <strong>{totalBookmarks}</strong>
          <span>Bookmarks saved</span>
        </article>

        <article>
          <strong>{aptitudeAccuracy}%</strong>
          <span>Aptitude accuracy</span>
        </article>
      </div>

      <div className="progress-dashboard-grid">
        <article className="topic-progress-card">
          <h3>Topic-wise progress</h3>

          <div className="progress-topic-list">
            {topicProgress.map((topic) => (
              <div className="progress-topic-row" key={topic.label}>
                <div>
                  <strong>{topic.label}</strong>
                  <span>{topic.detail}</span>
                </div>

                <div>
                  <span>{topic.value}%</span>
                  <ProgressBar value={topic.value} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="mock-performance-card">
          <p className="eyebrow">MOCK-TEST PERFORMANCE</p>
          <strong>{mockAverage}%</strong>
          <span>average score</span>
          <p>
            {mockTestsCompleted === 0
              ? "Complete a mock test to see your performance here."
              : `${mockTestsCompleted} mock test${
                  mockTestsCompleted === 1 ? "" : "s"
                } completed.`}
          </p>

          <Link className="outline-button" to="/mock-tests">
            Take a mock test
          </Link>
        </article>
      </div>

      <article className="next-step-card">
        <div>
          <p className="eyebrow">NEXT BEST STEP</p>
          <h3>
            {totalAttempted === 0
              ? "Start with a short aptitude practice session."
              : codingSolved === 0
                ? "Solve a coding question to build your coding progress."
                : "Continue your routine with a timed mock test."}
          </h3>
        </div>

        <Link className="primary-button" to="/aptitude">
          Practice now
        </Link>
      </article>
    </section>
  );
}

export default ProgressDashboard;