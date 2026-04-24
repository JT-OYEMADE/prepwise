'use client';
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* HEADER */}
      <header className="header">
        <div className="header-inner">
          <Link href="/" className="logo">
            <div className="logo-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <span className="logo-name">Prepwise</span>
          </Link>
          <nav className="header-nav">
            <Link href="/study" className="nav-link">
              Study
            </Link>
            <Link href="/mcq" className="nav-link">
              MCQ
            </Link>
            <Link href="/test" className="nav-link">
              Test
            </Link>
            <span className="header-badge">Free · AI Powered</span>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <main>
        <div className="container">
          <section className="hero">
            <div className="hero-tag">
              <span className="hero-tag-dot" />
              Your AI Study Companion
            </div>
            <h1 className="hero-title">
              Study Smarter,
              <br />
              <span className="accent">Pass with Confidence</span>
            </h1>
            <p className="hero-subtitle">
              AI-powered tutoring for JAMB, WAEC, IELTS, SAT, A-Levels and more.
              Free forever.
            </p>

            {/* MODE CARDS */}
            <div className="modes-grid">
              <Link href="/study" className="mode-card mode-study">
                <div className="mode-card-icon-wrap">📚</div>
                <h2 className="mode-card-title">AI Tutor</h2>
                <p className="mode-card-desc">
                  Learn any topic with a patient AI tutor that adapts to your
                  level and builds on what you know.
                </p>
                <span className="mode-card-cta">
                  Start studying
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>

              <Link href="/mcq" className="mode-card mode-mcq">
                <div className="mode-card-icon-wrap">🧠</div>
                <h2 className="mode-card-title">Practice Questions</h2>
                <p className="mode-card-desc">
                  Test yourself with exam-style multiple choice questions.
                  Instant feedback on every answer.
                </p>
                <span
                  className="mode-card-cta"
                  style={{ color: "var(--success)" }}
                >
                  Practice now
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>

              <Link href="/test" className="mode-card mode-test">
                <div className="mode-card-icon-wrap">✍️</div>
                <h2 className="mode-card-title">Take a Test</h2>
                <p className="mode-card-desc">
                  Answer questions by text or voice and get detailed AI grading
                  with a model answer.
                </p>
                <span
                  className="mode-card-cta"
                  style={{ color: "#fb923c" }}
                >
                  Take a test
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* STATS */}
            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-value">10,000+</span>
                <span className="stat-label">Questions generated</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">9</span>
                <span className="stat-label">Exam bodies supported</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">Free</span>
                <span className="stat-label">Forever, no paywall</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        © 2026 Prepwise · Built by{" "}
        <a
          href="https://j-to.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Oluwatomisin
        </a>{" "}
        · Powered by Together AI
      </footer>
    </>
  );
}

