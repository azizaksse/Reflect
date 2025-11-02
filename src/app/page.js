'use client';

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-animate]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
  const featureHighlights = [
    {
      title: "Linked notes",
      body: "Create evergreen notes that automatically connect to related ideas. Surfacing backlinks keeps context one click away.",
    },
    {
      title: "Daily planner",
      body: "Start every day inside a focused view that blends tasks, events, and reflections pulled from your knowledge base.",
    },
    {
      title: "Graph overview",
      body: "Visualise how your thinking compounds over time with a luminous graph highlighting clusters and relationships.",
    },
  ];

  const superpowers = [
    {
      title: "Capture effortlessly",
      body: "Keyboard-driven capture on desktop and mobile so every thought lands in the right spot instantly.",
    },
    {
      title: "Resurface ideas",
      body: "Smart resurfacing keeps important notes in motion with spaced reminders and backlinks.",
    },
  ];

  const memory = [
    {
      title: "Never lose information",
      body: "Encrypted sync and automatic backups mean your second brain is always up to date and exportable.",
    },
    {
      title: "Spotlight search",
      body: "Find anything in milliseconds. Search across titles, page content, tasks, and linked references.",
    },
  ];

  const testimonials = [
    {
      quote:
        "Reflect is the only note app where my thinking compounds. The graph view and AI assistant help me get back to creativity faster.",
      author: "Ava Chen - Researcher",
    },
    {
      quote:
        "My meetings run smoother because I can capture ideas, generate follow ups, and share summaries in minutes.",
      author: "Martin Gomez - Product Lead",
    },
    {
      quote:
        "I switched from half a dozen tools to Reflect. Everything is linked, searchable, and ready for deep work.",
      author: "Priya Patel - Founder",
    },
  ];

  return (
    <div className="page-shell">
      <header className="top-bar">
        <div className="logo">Reflect</div>
        <nav className="top-nav" aria-label="Primary">
          <a href="#features">Features</a>
          <a href="#assistant">AI</a>
          <a href="#pricing">Pricing</a>
          <a href="#academy">Academy</a>
        </nav>
        <div className="top-actions">
          <a className="ghost-btn" href="#login">
            Log in
          </a>
          <a className="primary-btn" href="#start">
            Start free trial
          </a>
        </div>
      </header>

      <main className="content">
        <section className="hero">
          <p className="pill" data-animate="true" style={{ "--delay": "0s" }}>
            Designed for thinkers
          </p>
          <h1 data-animate="true" style={{ "--delay": "0.1s" }}>Think better with Reflect</h1>
          <p className="hero-sub" data-animate="true" style={{ "--delay": "0.18s" }}>
            Reflect is your second brain: capture your ideas, connect your knowledge, and
            let an AI copilot help you write, recall, and act faster than ever.
          </p>
          <div className="hero-actions" data-animate="true" style={{ "--delay": "0.26s" }}>
            <a
              className="primary-btn"
              href="#start"
              data-animate="true"
              style={{ "--delay": "0.48s" }}
            >
              Start 14-day free trial
            </a>
            <a
              className="secondary-btn"
              href="#tour"
              data-animate="true"
              style={{ "--delay": "0.36s" }}
            >
              Watch product tour
            </a>
          </div>

          <div className="hero-preview" data-animate="true" style={{ "--delay": "0.34s" }}>
            <div className="preview-card" data-animate="true" style={{ "--delay": "0.4s" }}>
              <div className="preview-header">
                <span className="preview-title">Launch day</span>
                <span className="preview-subtitle">Daily note - Tue 9:00 AM</span>
              </div>
              <div className="preview-body">
                <div className="preview-column">
                  <h3>Today&apos;s focus</h3>
                  <ul>
                    <li>Ship weekly product update</li>
                    <li>Outline AI writing guide</li>
                    <li>Review meeting insights</li>
                  </ul>
                </div>
                <div className="preview-column">
                  <h3>Calendar</h3>
                  <p>6 events synced from Google</p>
                  <div className="calendar-grid" aria-hidden="true">
                    <span>M</span>
                    <span>T</span>
                    <span>W</span>
                    <span>Th</span>
                    <span>F</span>
                    <span>Sa</span>
                    <span>Su</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="preview-widget" data-animate="true" style={{ "--delay": "0.48s" }}>
              <p className="widget-title">Daily reflections</p>
              <p className="widget-body">
                &ldquo;Reflect keeps me organised without getting in the way. The AI assistant
                feels like a thoughtful teammate who always brings context.&rdquo;
              </p>
              <p className="widget-meta">Jamie - Product strategist</p>
            </div>
          </div>
        </section>

        <section id="features" className="feature-grid" data-animate="true">
          <h2 data-animate="true" style={{ "--delay": "0s" }}>Unlock your second brain</h2>
          <p className="section-sub" data-animate="true" style={{ "--delay": "0.12s" }}>
            Every note lives inside a flexible graph. Link ideas, surface context, and
            stay in flow with a spatial workspace built for clarity.
          </p>
          <div className="grid">
            {featureHighlights.map((item, index) => (
              <article
                key={item.title}
                data-animate="true"
                style={{ "--delay": `${0.14 * index + 0.18}s` }}
              >
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="assistant" className="ai-assistant" data-animate="true">
          <h2 data-animate="true" style={{ "--delay": "0s" }}>Notes with an AI assistant</h2>
          <p className="section-sub" data-animate="true" style={{ "--delay": "0.12s" }}>
            Ask questions, summarise meetings, and co-write documents with an integrated AI
            partner trained on your notes.
          </p>
          <div className="assistant-card" data-animate="true" style={{ "--delay": "0.24s" }}>
            <div className="terminal">
              <div className="terminal-header">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
              <div className="terminal-body">
                <p>
                  <span className="prompt">You</span> Recap last sprint retro.
                </p>
                <p>
                  <span className="prompt ai">Reflect AI</span> Highlights shipped calendar
                  sync, noted friction around task views, and set focus blocks for deep
                  work.
                </p>
                <p>
                  <span className="prompt">You</span> Draft follow-up for stakeholders.
                </p>
                <p>
                  <span className="prompt ai">Reflect AI</span> Draft ready. Includes wins,
                  risks, and asks for feedback by Friday.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits" data-animate="true">
          <h2 data-animate="true" style={{ "--delay": "0s" }}>Give your brain superpowers</h2>
          <div className="grid two-col">
            {superpowers.map((item, index) => (
              <article
                key={item.title}
                data-animate="true"
                style={{ "--delay": `${0.16 * index + 0.12}s` }}
              >
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="memory" data-animate="true">
          <h2 data-animate="true" style={{ "--delay": "0s" }}>Never lose information</h2>
          <div className="grid two-col">
            {memory.map((item, index) => (
              <article
                key={item.title}
                data-animate="true"
                style={{ "--delay": `${0.16 * index + 0.12}s` }}
              >
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="integrations" data-animate="true">
          <h2 data-animate="true" style={{ "--delay": "0s" }}>Use Reflect with the tools you love</h2>
          <p className="section-sub" data-animate="true" style={{ "--delay": "0.12s" }}>
            Sync calendars, contacts, and tasks to build a connected workspace tailored to
            your flow.
          </p>
          <div className="integration-icons" data-animate="true" style={{ "--delay": "0.24s" }}>
            <span data-animate="true" style={{ "--delay": "0.28s" }}>
              Google Calendar
            </span>
            <span data-animate="true" style={{ "--delay": "0.32s" }}>
              Apple Calendar
            </span>
            <span data-animate="true" style={{ "--delay": "0.36s" }}>
              Notion
            </span>
            <span data-animate="true" style={{ "--delay": "0.4s" }}>
              Slack
            </span>
            <span data-animate="true" style={{ "--delay": "0.44s" }}>
              Zapier
            </span>
          </div>
        </section>

        <section id="pricing" className="pricing" data-animate="true">
          <div className="pricing-card" data-animate="true" style={{ "--delay": "0s" }}>
            <p className="pill" data-animate="true" style={{ "--delay": "0.08s" }}>
              Simple pricing
            </p>
            <h2 data-animate="true" style={{ "--delay": "0.16s" }}>$10 per month</h2>
            <ul>
              <li data-animate="true" style={{ "--delay": "0.22s" }}>
                Unlimited notes, links, and uploads
              </li>
              <li data-animate="true" style={{ "--delay": "0.28s" }}>
                Native AI assistant on every page
              </li>
              <li data-animate="true" style={{ "--delay": "0.34s" }}>
                Secure sync across all devices
              </li>
              <li data-animate="true" style={{ "--delay": "0.4s" }}>
                14-day free trial - cancel anytime
              </li>
            </ul>
            <a className="primary-btn" href="#start">
              Start free trial
            </a>
          </div>
        </section>

        <section className="testimonials" data-animate="true">
          <h2 data-animate="true" style={{ "--delay": "0s" }}>Loved by thinkers</h2>
          <div className="testimonial-grid">
            {testimonials.map((item, index) => (
              <article
                key={item.author}
                data-animate="true"
                style={{ "--delay": `${0.16 * index + 0.12}s` }}
              >
                <p className="quote">&ldquo;{item.quote}&rdquo;</p>
                <p className="meta">{item.author}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="academy" className="academy" data-animate="true">
          <h2 data-animate="true" style={{ "--delay": "0s" }}>Learn how to take great notes</h2>
          <p className="section-sub" data-animate="true" style={{ "--delay": "0.12s" }}>
            Join our academy for live workshops, templates, and best practices from the
            Reflect community.
          </p>
          <a
            className="secondary-btn"
            href="#academy"
            data-animate="true"
            style={{ "--delay": "0.24s" }}
          >
            Explore the academy
          </a>
        </section>
      </main>

      <footer className="site-footer" data-animate="true">
        <div className="footer-top" data-animate="true" style={{ "--delay": "0s" }}>
          <div data-animate="true" style={{ "--delay": "0.08s" }}>
            <div className="logo">Reflect</div>
            <p className="footnote">
              Think better. Remember more. Build a second brain with Reflect.
            </p>
          </div>
          <div className="footer-links">
            <div data-animate="true" style={{ "--delay": "0.16s" }}>
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#assistant">AI</a>
              <a href="#pricing">Pricing</a>
              <a href="#academy">Academy</a>
            </div>
            <div data-animate="true" style={{ "--delay": "0.22s" }}>
              <h4>Company</h4>
              <a href="#about">About</a>
              <a href="#blog">Blog</a>
              <a href="#careers">Careers</a>
              <a href="#contact">Contact</a>
            </div>
            <div data-animate="true" style={{ "--delay": "0.28s" }}>
              <h4>Resources</h4>
              <a href="#docs">Docs</a>
              <a href="#community">Community</a>
              <a href="#status">Status</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom" data-animate="true" style={{ "--delay": "0.36s" }}>
          <span>© 2024 Reflect Labs</span>
          <div className="footer-policy">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#cookies">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
