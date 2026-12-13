import { memo } from "react";
import { Link } from "react-router-dom";

function ActivityPanel({ title, description, items, actionLabel, actionTo }) {
  return (
    <article className="activity-panel">
      <div className="activity-panel-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        {actionTo ? (
          <Link className="text-button" to={actionTo}>
            {actionLabel}
          </Link>
        ) : (
          <button className="text-button" type="button">
            {actionLabel}
          </button>
        )}
      </div>

      <ul className="activity-list">
        {items.map((item) => (
          <li key={item.title}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.meta}</p>
            </div>
            <span>{item.status}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default memo(ActivityPanel);