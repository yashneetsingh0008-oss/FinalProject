import { Suspense } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

function PageFallback() {
  return (
    <div className="api-practice">
      <p className="api-status" role="status">
        Loading page…
      </p>
    </div>
  );
}

function MainLayout() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell" id="top">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <Link className="brand" to="/" aria-label="Placement Pro home">
          <span className="brand-mark">P</span>
          <span>
            Placement <strong>Pro</strong>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/aptitude">Aptitude</NavLink>
          <NavLink to="/coding">Coding</NavLink>
          <NavLink to="/technical-interview">Technical</NavLink>
          <NavLink to="/companies">Companies</NavLink>
          <NavLink to="/mock-tests">Mock Tests</NavLink>
          <NavLink to="/interview-prep">Interview Prep</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <NavLink to="/progress">Progress</NavLink>
          <NavLink to="/bonus-quiz">Bonus Quiz</NavLink>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="site-footer">
        <p>© 2026 Placement Pro. Built for focused placement preparation.</p>
        <button className="text-button" onClick={scrollToTop} type="button">
          Back to top ↑
        </button>
      </footer>
    </div>
  );
}

export default MainLayout;