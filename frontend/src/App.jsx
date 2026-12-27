
import { useState, useEffect } from "react";
import {
  LayoutDashboard, ShieldAlert, Link as LinkIcon,
  History, BookOpen, Settings, Search, Menu,
  ShieldCheck, AlertTriangle, Activity, ArrowLeft,
  ExternalLink, RefreshCw
} from "lucide-react";

import {
  analyzeMessage,
  analyzeURL,
  getHistory,
  getInvestigation
} from "./api";

import "./App.css";
import LandingPage from "./LandingPage";

function App() {
  const [page, setPage] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");

  const [messageResult, setMessageResult] = useState(null);
  const [urlResult, setUrlResult] = useState(null);

  const [history, setHistory] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigation = [
    { name: "Home", icon: LayoutDashboard },
    { name: "Message Analyzer", icon: ShieldAlert },
    { name: "URL Analyzer", icon: LinkIcon },
    { name: "Investigation History", icon: History },
    { name: "Knowledge Base", icon: BookOpen },
    { name: "Settings", icon: Settings }
  ];

  function navigate(name) {
    setPage(name);
    setError("");
    setSelectedReport(null);

    if (name === "Investigation History") {
      loadHistory();
    }
  }

  async function loadHistory() {
    setLoading(true);
    setError("");

    try {
      const data = await getHistory();
      setHistory(data.investigations || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  if (page === "Overview") {
    loadHistory();
  }
}, [page]);

  async function handleMessageAnalysis(e) {
    e.preventDefault();

    if (!message.trim()) {
      setError("Please enter a message to investigate.");
      return;
    }

    setLoading(true);
    setError("");
    setMessageResult(null);

    try {
      const result = await analyzeMessage(message);
setMessageResult(result);
await loadHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleURLAnalysis(e) {
    e.preventDefault();

    if (!url.trim()) {
      setError("Please enter a URL to investigate.");
      return;
    }

    setLoading(true);
    setError("");
    setUrlResult(null);

    try {
      const result = await analyzeURL(url);
      setUrlResult(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function openReport(id) {
    setLoading(true);
    setError("");

    try {
      const result = await getInvestigation(id);
      setSelectedReport(result);
      setPage("Report");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function clearMessage() {
    setMessage("");
    setMessageResult(null);
    setError("");
  }

  function clearURL() {
    setUrl("");
    setUrlResult(null);
    setError("");
  }

  function riskClass(level) {
    return (level || "unknown").toLowerCase();
  }

  function ResultCard({ result }) {
    if (!result) return null;

    const report = result.investigation_report || result.investigation || {};
    const explanation = result.explainable_report || {};
    const ai = result.ai_explanation || {};

    return (
      <section className="result-panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">INVESTIGATION COMPLETE</span>
            <h2>Analysis Report</h2>
          </div>
          <span className={`risk-badge ${riskClass(report.risk_level)}`}>
            {report.risk_level || "Result available"}
          </span>
        </div>

        {report.risk_score !== undefined && (
          <div className="score-card">
            <div>
              <span className="muted">Risk score</span>
              <h1>{report.risk_score}<small>/100</small></h1>
            </div>
            <div className="score-track">
              <div
                className={`score-fill ${riskClass(report.risk_level)}`}
                style={{
                  width: `${Math.min(100, Math.max(0, Number(report.risk_score) || 0))}%`
                }}
              />
            </div>
          </div>
        )}

        {report.ml_prediction && (
          <div className="result-item">
            <strong>ML classification</strong>
            <span>{report.ml_prediction}</span>
          </div>
        )}

        {report.ml_spam_probability !== undefined && (
          <div className="result-item">
            <strong>Spam probability (model estimate)</strong>
            <span>{report.ml_spam_probability}%</span>
          </div>
        )}

        {report.categories?.length > 0 && (
          <div className="result-section">
            <h3>Detected categories</h3>
            <div className="chips">
              {report.categories.map((item, i) => (
                <span className="chip" key={i}>{item}</span>
              ))}
            </div>
          </div>
        )}

        {report.warning_signs?.length > 0 && (
          <div className="result-section">
            <h3>Warning signs</h3>
            <ul>
              {report.warning_signs.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {report.matched_patterns?.length > 0 && (
          <div className="result-section">
            <h3>Matched suspicious patterns</h3>
            <div className="chips">
              {report.matched_patterns.map((item, i) => (
                <span className="chip" key={i}>{item}</span>
              ))}
            </div>
          </div>
        )}

        {report.explanation && (
          <div className="result-section">
            <h3>Explanation</h3>
            <p>{report.explanation}</p>
          </div>
        )}

        {explanation.summary && (
          <div className="result-section">
            <h3>Investigation findings</h3>
            <p>{explanation.summary}</p>
          </div>
        )}

        {ai.explanation && (
          <div className="ai-card">
            <h3>AI explanation</h3>
            <p>{ai.explanation}</p>
          </div>
        )}

        {ai.status && ai.status !== "success" && (
          <div className="notice">
            AI explanation status: {ai.status}.
            {ai.fallback || ai.message || ""}
          </div>
        )}

        {report.recommendation && (
          <div className="recommendation">
            <ShieldCheck size={20} />
            <div>
              <h3>Safety recommendation</h3>
              <p>{report.recommendation}</p>
            </div>
          </div>
        )}

        {result.investigation_id && (
          <p className="muted small">
            Investigation ID: #{result.investigation_id}
          </p>
        )}

        <p className="disclaimer">
          This result is an automated assessment, not proof that a message
          or website is fraudulent or safe. Verify independently.
        </p>
      </section>
    );
  }


function Dashboard() {
  const total = history.length;

  const highRisk = history.filter(
    (item) => item.risk_level?.toLowerCase() === "high"
  ).length;

  const mediumRisk = history.filter(
    (item) => item.risk_level?.toLowerCase() === "medium"
  ).length;

  const lowRisk = history.filter(
    (item) => item.risk_level?.toLowerCase() === "low"
  ).length;

  const recentInvestigations = history.slice(0, 4);

  return (
    <>
      <div className="welcome-card">
        <span className="eyebrow">YOUR DIGITAL SAFETY SPACE</span>
        <h1>Your Digital Safety<br />Command Center.</h1>
        <p>
          Investigate suspicious messages and links before they put
          you at risk.
        </p>
        <button
          className="primary-btn"
          onClick={() => navigate("Message Analyzer")}
        >
          Start Investigation <ExternalLink size={16} />
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon purple"><Activity /></span>
          <p>Total Investigations</p>
          <h2>{total}</h2>
          <span className="muted">Saved message investigations</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon red"><AlertTriangle /></span>
          <p>High Risk</p>
          <h2>{highRisk}</h2>
          <span className="muted">High-risk results</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon orange"><ShieldAlert /></span>
          <p>Medium Risk</p>
          <h2>{mediumRisk}</h2>
          <span className="muted">Medium-risk results</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon green"><ShieldCheck /></span>
          <p>Low Risk</p>
          <h2>{lowRisk}</h2>
          <span className="muted">Low-risk results</span>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">GET STARTED</span>
          <h2>Choose an investigation</h2>
        </div>
      </div>

      <div className="quick-grid">
        <button
          className="quick-card"
          onClick={() => navigate("Message Analyzer")}
        >
          <span className="quick-icon"><ShieldAlert /></span>
          <h3>Message Analyzer</h3>
          <p>Check suspicious SMS, emails and messages.</p>
          <span className="quick-link">Analyze message →</span>
        </button>

        <button
          className="quick-card"
          onClick={() => navigate("URL Analyzer")}
        >
          <span className="quick-icon"><LinkIcon /></span>
          <h3>URL Analyzer</h3>
          <p>Inspect suspicious website links and indicators.</p>
          <span className="quick-link">Investigate URL →</span>
        </button>
      </div>

      <div className="section-heading history-heading">
        <div>
          <span className="eyebrow">YOUR ACTIVITY</span>
          <h2>Recent investigations</h2>
        </div>

        <button
          className="text-btn"
          onClick={() => navigate("Investigation History")}
        >
          View all →
        </button>
      </div>

      {recentInvestigations.length === 0 ? (
        <div className="empty-card">
          <History size={28} />
          <p>No investigations yet. Start by checking a suspicious message.</p>
          <button
            className="secondary-btn"
            onClick={() => navigate("Message Analyzer")}
          >
            Start investigating
          </button>
        </div>
      ) : (
        <div className="table-card">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Message</th>
                  <th>Risk Score</th>
                  <th>Risk Level</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {recentInvestigations.map((item) => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>
                    <td className="message-cell">{item.message}</td>
                    <td>{item.risk_score}</td>
                    <td>
                      <span className={`risk-badge ${riskClass(item.risk_level)}`}>
                        {item.risk_level}
                      </span>
                    </td>
                    <td>
                      <button
                        className="text-btn"
                        onClick={() => openReport(item.id)}
                      >
                        View report →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}


  function MessageAnalyzer() {
    return (
      <>
        <PageHeading
          eyebrow="MESSAGE INVESTIGATION"
          title="Is this message trustworthy?"
          subtitle="Paste a suspicious SMS, email or WhatsApp message to investigate it."
        />

        <form className="analyzer-card" onSubmit={handleMessageAnalysis}>
          <label htmlFor="message">Message content</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Paste your suspicious message here..."
            rows="7"
          />
          <p className="privacy-note">
            <ShieldCheck size={16} />
            Avoid submitting real passwords, OTPs or sensitive personal information.
          </p>
          <div className="button-row">
            <button className="primary-btn" type="submit" disabled={loading}>
              {loading ? "Analyzing..." : "Analyze Message"}
            </button>
            <button className="secondary-btn" type="button" onClick={clearMessage}>
              Clear
            </button>
          </div>
        </form>

        {messageResult && <ResultCard result={messageResult} />}
      </>
    );
  }

  function URLAnalyzer() {
    return (
      <>
        <PageHeading
          eyebrow="URL INVESTIGATION"
          title="Check before you click."
          subtitle="Investigate suspicious website links for possible warning signs."
        />

        <form className="analyzer-card" onSubmit={handleURLAnalysis}>
          <label htmlFor="url">Website URL</label>
          <div className="url-input">
            <LinkIcon size={19} />
            <input
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              type="text"
            />
          </div>
          <p className="privacy-note">
            <ShieldCheck size={16} />
            This tool checks URL patterns. It does not guarantee that a website is safe.
          </p>
          <div className="button-row">
            <button className="primary-btn" type="submit" disabled={loading}>
              {loading ? "Investigating..." : "Investigate URL"}
            </button>
            <button className="secondary-btn" type="button" onClick={clearURL}>
              Clear
            </button>
          </div>
        </form>

    {urlResult && (
  <section className="result-panel">

    {!urlResult.investigation?.valid_url ? (
      <div className="notice">
        <AlertTriangle size={20} />
        {urlResult.investigation?.error || "Invalid URL. Please check the link."}
      </div>
    ) : (
      <>
        <div className="section-heading">
          <div>
            <span className="eyebrow">URL INVESTIGATION COMPLETE</span>
            <h2>Website Analysis Report</h2>
          </div>

          <span className={`risk-badge ${riskClass(
            urlResult.investigation.risk_level
          )}`}>
            {urlResult.investigation.risk_level} Risk
          </span>
        </div>

        <div className="score-card">
          <div>
            <span className="muted">URL Risk Score</span>
            <h1>
              {urlResult.investigation.risk_score}
              <small>/100</small>
            </h1>
          </div>

          <div className="score-track">
            <div
              className={`score-fill ${riskClass(
                urlResult.investigation.risk_level
              )}`}
              style={{
                width: `${urlResult.investigation.risk_score}%`
              }}
            />
          </div>
        </div>

        <div className="result-section">
          <h3>Submitted URL</h3>
          <p className="url-value">
            {urlResult.investigation.url || urlResult.submitted_url}
          </p>
        </div>

        <div className="result-item">
          <strong>Detected domain</strong>
          <span>{urlResult.investigation.domain}</span>
        </div>

        <div className="result-section">
          <h3>
            <AlertTriangle size={17} /> Security warnings
          </h3>

          {urlResult.investigation.warnings?.length > 0 ? (
            <ul>
              {urlResult.investigation.warnings.map((warning, index) => (
                <li key={index}>{warning}</li>
              ))}
            </ul>
          ) : (
            <p>No warning signs were detected by the current URL checks.</p>
          )}
        </div>

        <div className="recommendation">
          <ShieldCheck size={20} />
          <div>
            <h3>Safety recommendation</h3>
            <p>{urlResult.investigation.recommendation}</p>
          </div>
        </div>

        <p className="disclaimer">
          This assessment checks URL patterns only. It does not use
          live threat intelligence or guarantee that a website is safe.
          Always verify unfamiliar links independently.
        </p>
      </>
    )}
  </section>
)}
      </>
    );
  }

  function HistoryPage() {
    return (
      <>
        <PageHeading
          eyebrow="SAVED INVESTIGATIONS"
          title="Investigation History"
          subtitle="Review your previously investigated messages and reports."
        />

        <div className="table-card">
          <div className="table-toolbar">
            <h3>All investigations</h3>
            <button className="secondary-btn" onClick={loadHistory}>
              <RefreshCw size={15} /> Refresh
            </button>
          </div>

          {history.length === 0 && !loading ? (
            <div className="empty-card">
              <History size={28} />
              <p>No saved investigations found.</p>
            </div>
          ) : (
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Submitted message</th>
                    <th>Risk score</th>
                    <th>Risk level</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td>#{item.id}</td>
                      <td className="message-cell">{item.message}</td>
                      <td>{item.risk_score}</td>
                      <td>
                        <span className={`risk-badge ${riskClass(item.risk_level)}`}>
                          {item.risk_level}
                        </span>
                      </td>
                      <td>{item.created_at ? new Date(item.created_at).toLocaleString() : "—"}</td>
                      <td>
                        <button className="text-btn" onClick={() => openReport(item.id)}>
                          View report →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </>
    );
  }

  function ReportPage() {
    if (!selectedReport) {
      return <p className="muted">No report selected.</p>;
    }

    return (
      <>
        <button className="text-btn back-btn" onClick={() => navigate("Investigation History")}>
          <ArrowLeft size={16} /> Back to history
        </button>
        <PageHeading
          eyebrow={`INVESTIGATION #${selectedReport.id}`}
          title="Investigation Report"
          subtitle={selectedReport.created_at ? new Date(selectedReport.created_at).toLocaleString() : ""}
        />
        <div className="result-panel">
          <p><strong>Submitted message:</strong></p>
          <p>{selectedReport.message}</p>
          <ResultCard result={selectedReport.report || {}} />
        </div>
      </>
    );
  }

  function KnowledgeBase() {
    const topics = [
      ["Banking and KYC Scams", "Fraudsters impersonate banks and request OTPs, account details or KYC updates."],
      ["Phishing Attacks", "Fake links and websites attempt to steal passwords and personal information."],
      ["Prize and Lottery Scams", "Unexpected prize claims may be used to demand fees or personal details."],
      ["Urgency and Threat Scams", "Scammers use fear, deadlines and threats to pressure people into acting quickly."]
    ];

    return (
      <>
        <PageHeading
          eyebrow="LEARN AND STAY SAFE"
          title="Scam Knowledge Base"
          subtitle="Understand common scam techniques and how to protect yourself."
        />
        <div className="knowledge-grid">
          {topics.map(([title, description]) => (
            <div className="knowledge-card" key={title}>
              <span className="quick-icon"><BookOpen /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="muted small">Safety tip: Verify unexpected requests through official channels.</span>
            </div>
          ))}
        </div>
      </>
    );
  }

  function SettingsPage() {
    return (
      <>
        <PageHeading
          eyebrow="PREFERENCES"
          title="Settings"
          subtitle="Application information and configuration."
        />
        <div className="analyzer-card">
          <h3>ScamShield AI</h3>
          <p>AI-powered Digital Scam Investigator</p>
          <p className="muted">Frontend: React</p>
          <p className="muted">Backend: Python FastAPI</p>
          <p className="muted">API address: http://127.0.0.1:8000</p>
        </div>
      </>
    );
  }

  function PageHeading({ eyebrow, title, subtitle }) {
    return (
      <div className="page-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    );
  }

  const pageContent = {
    "Home": null,
    "Overview": <Dashboard />,
    "Message Analyzer": <MessageAnalyzer />,
    "URL Analyzer": <URLAnalyzer />,
    "Investigation History": <HistoryPage />,
    "Knowledge Base": <KnowledgeBase />,
    "Settings": <SettingsPage />,
    "Report": <ReportPage />
  };



if (page === "Home") {
  return (
    <LandingPage
      onGetStarted={() => navigate("Overview")}
    />
  );
}

return (
      <div className="app-layout">
      <aside className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
        <div className="brand">
          <span className="brand-mark"><ShieldCheck /></span>
          {sidebarOpen && (
            <div>
              <h2>ScamShield<span> AI</span></h2>
              <small>Digital Scam Investigator</small>
            </div>
          )}
        </div>

        {sidebarOpen && <p className="nav-label">WORKSPACE</p>}

        <nav>
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${page === name ? "active" : ""}`}
              onClick={() => navigate(name)}
              title={name}
            >
              <Icon size={19} />
              {sidebarOpen && <span>{name}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="security-note">
            <ShieldCheck size={19} />
            {sidebarOpen && (
              <div>
                <strong>Stay protected</strong>
                <small>Think before you click.</small>
              </div>
            )}
          </div>
          {sidebarOpen && <p className="sidebar-footer">SCAMSHIELD AI · 2026</p>}
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={21} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>{page}</strong>
          </div>

          <div className="topbar-right">
            <span className="status-dot" />
            <span>Investigator</span>
          </div>
        </header>

        <div className="content">
          {error && (
            <div className="error-banner">
              <AlertTriangle size={18} />
              <span>{error}</span>
              <button onClick={() => setError("")}>×</button>
            </div>
          )}

          {loading && (
            <div className="loading-line">
              <span /> Processing your request...
            </div>
          )}

          {pageContent[page]}
        </div>

        <footer className="footer">
          ScamShield AI · Stay Alert. Stay Protected.
        </footer>
      </main>
    </div>
  );
}

export default App;
