
import React from "react";
import {
  ShieldCheck,
  MessageSquareText,
  Link2,
  Search,
  FileText,
  ArrowRight,
  LockKeyhole,
  AlertTriangle,
  CheckCircle2,
  ScanSearch,
} from "lucide-react";
import "./LandingPage.css";

export default function LandingPage({ onGetStarted }) {
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <a className="landing-logo" href="#home">
          <span className="logo-icon"><ShieldCheck size={23} /></span>
          ScamShield<span>AI</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <button className="nav-button" onClick={onGetStarted}>
          Get Started <ArrowRight size={16} />
        </button>
      </nav>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="hero-tag">
              <ShieldCheck size={15} />
              YOUR DIGITAL SAFETY COMPANION
            </div>

            <h1>
              Think Before
              <br />
              You <span>Click.</span>
            </h1>

            <p>
              A smarter way to investigate suspicious messages and URLs.
              Understand potential scam indicators before you take action.
            </p>

            <div className="hero-actions">
              <button className="primary-button" onClick={onGetStarted}>
                Start Investigation <ArrowRight size={18} />
              </button>
              <a className="secondary-button" href="#how-it-works">
                Learn How It Works
              </a>
            </div>

            <div className="hero-note">
              <LockKeyhole size={15} />
              Make informed decisions. Stay alert online.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="scan-card">
              <div className="scan-card-top">
                <div className="scan-icon"><ScanSearch size={22} /></div>
                <span>SCAMSHIELD ANALYSIS</span>
                <span className="live-dot"></span>
              </div>

              <div className="scan-heading">Your safety starts with awareness.</div>
              <div className="scan-description">
                Investigate suspicious digital communication.
              </div>

              <div className="scan-example">
                <div className="example-label">
                  <MessageSquareText size={16} /> MESSAGE CHECK
                </div>
                <p>
                  "Your account will be blocked. Verify your details
                  immediately..."
                </p>
                <div className="example-warning">
                  <AlertTriangle size={16} />
                  Suspicious indicators detected
                </div>
              </div>

              <div className="scan-footer">
                <span><CheckCircle2 size={15} /> Explainable findings</span>
                <span><ShieldCheck size={15} /> Risk awareness</span>
              </div>
            </div>
            <div className="floating-shield"><ShieldCheck size={28} /></div>
          </div>
        </section>

        <section className="trust-strip">
          <span>BUILT TO HELP YOU</span>
          <strong>Recognize</strong>
          <strong>Investigate</strong>
          <strong>Understand</strong>
          <strong>Stay Aware</strong>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-tag">WHAT WE OFFER</span>
            <h2>One platform. More digital awareness.</h2>
            <p>
              Explore tools that help you examine suspicious messages
              and links with greater confidence.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon purple"><MessageSquareText /></div>
              <h3>Message Analysis</h3>
              <p>
                Examine suspicious messages for common scam patterns,
                misleading claims and warning signs.
              </p>
              <span>01</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon green"><Link2 /></div>
              <h3>URL Investigation</h3>
              <p>
                Inspect URL structure for potentially suspicious
                characteristics and unsafe patterns.
              </p>
              <span>02</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon orange"><Search /></div>
              <h3>Risk Assessment</h3>
              <p>
                View an indicative risk level, detected warning signs
                and supporting analysis.
              </p>
              <span>03</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon blue"><FileText /></div>
              <h3>Investigation History</h3>
              <p>
                Revisit your previous message investigations and
                review their reports.
              </p>
              <span>04</span>
            </article>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-tag">SIMPLE PROCESS</span>
            <h2>How ScamShield AI works</h2>
            <p>Four simple steps to make more informed decisions.</p>
          </div>

          <div className="steps-grid">
            <div className="step-item">
              <div className="step-number">01</div>
              <h3>Submit</h3>
              <p>Enter a suspicious message or URL for investigation.</p>
            </div>
            <div className="step-item">
              <div className="step-number">02</div>
              <h3>Analyze</h3>
              <p>Our detection tools examine patterns and indicators.</p>
            </div>
            <div className="step-item">
              <div className="step-number">03</div>
              <h3>Understand</h3>
              <p>Review the risk assessment and explanation.</p>
            </div>
            <div className="step-item">
              <div className="step-number">04</div>
              <h3>Stay Aware</h3>
              <p>Use the findings to make safer digital decisions.</p>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-icon"><ShieldCheck size={34} /></div>
          <div>
            <span className="section-tag">OUR PURPOSE</span>
            <h2>Digital safety begins with awareness.</h2>
            <p>
              ScamShield AI is designed to make suspicious digital
              communication easier to investigate. It combines
              pattern-based detection, machine-learning analysis and
              explainable findings to support informed decisions.
            </p>
          </div>
        </section>

        <section className="final-cta">
          <span className="section-tag">TAKE THE FIRST STEP</span>
          <h2>Don't let uncertainty decide your next click.</h2>
          <p>Investigate first. Understand the warning signs. Then decide.</p>
          <button className="primary-button" onClick={onGetStarted}>
            Start Your Investigation <ArrowRight size={18} />
          </button>
        </section>
      </main>

      <footer className="landing-footer">
        <a className="landing-logo" href="#home">
          <span className="logo-icon"><ShieldCheck size={21} /></span>
          ScamShield<span>AI</span>
        </a>
        <p>Building awareness for a safer digital world.</p>
        <small>
          Disclaimer: ScamShield AI provides indicative analysis and
          cannot guarantee that a message or website is safe or fraudulent.
          Always verify through official channels.
        </small>
        <div className="footer-bottom">
          © 2026 ScamShield AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
