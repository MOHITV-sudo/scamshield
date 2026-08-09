import { useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const quickScenarios = [
  {
    name: "UPI Scam",
    icon: "💳",
    category: "Payment / UPI",
    text: "Your UPI refund is pending. Click this link and enter your UPI PIN to receive your refund immediately.",
  },
  {
    name: "Fake Job",
    icon: "💼",
    category: "Job Offer",
    text: "Congratulations! You have been selected for a work-from-home job earning ₹50,000 per month. Pay ₹2,000 registration fee today to start immediately.",
  },
  {
    name: "Delivery Scam",
    icon: "📦",
    category: "Delivery",
    text: "Your package could not be delivered. Pay ₹25 redelivery charges using the link below to receive your parcel today.",
  },
  {
    name: "Banking Scam",
    icon: "🏦",
    category: "Banking",
    text: "Your bank account will be blocked today. Verify your account immediately by clicking this link and entering your banking details.",
  },
  {
    name: "Prize Scam",
    icon: "🎁",
    category: "Message",
    text: "Congratulations! You have won ₹50,000. Pay ₹499 processing fee immediately to claim your prize.",
  },
  {
    name: "Investment Scam",
    icon: "📈",
    category: "Message",
    text: "Invest ₹5,000 today and receive guaranteed returns of ₹50,000 within 7 days. Limited slots available.",
  },
];

function App() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Message");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeMessage = async () => {
    if (!text.trim()) {
      setError("Please paste a message first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          category,
        }),
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Unable to connect to ScamShield backend.");
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setText("");
    setCategory("Message");
    setResult(null);
    setError("");
  };

  const loadScenario = (scenario) => {
    setText(scenario.text);
    setCategory(scenario.category);
    setResult(null);
    setError("");
  };

  return (
    <div className="app">
      {/* NAVBAR */}

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">🛡️</div>
          <span>ScamShield</span>
        </div>

        <div className="nav-badge">AI-Powered Protection</div>
      </header>

      <main>
        {/* QUICK SCAN */}

        <section className="quick-scan">
          <div className="quick-scan-header">
            <h2>⚡ Quick Scan</h2>
            <p>Try a realistic scam scenario</p>
          </div>

          <div className="scenario-grid">
            {quickScenarios.map((scenario) => (
              <button
                key={scenario.name}
                type="button"
                className="scenario-btn"
                onClick={() => loadScenario(scenario)}
              >
                <span className="scenario-icon">{scenario.icon}</span>
                <span>{scenario.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* HERO */}

        <section className="hero">
          <div className="hero-badge">🛡️ Stay one step ahead</div>

          <h1>
            Don't get fooled.
            <br />
            <span>Know the red flags.</span>
          </h1>

          <p>
            Paste a suspicious message, job offer, rental listing, or online
            communication. ScamShield uses AI to identify warning signs and help
            you stay safe.
          </p>
        </section>

        {/* ANALYZER */}

        <section className="analyzer-card">
          {/* CATEGORY SELECTOR */}

          <div className="category-section">
            <h3>What are you checking?</h3>

            <div className="category-buttons">
              {[
                ["💬", "Message"],
                ["💼", "Job Offer"],
                ["💳", "Payment / UPI"],
                ["📦", "Delivery"],
                ["🏦", "Banking"],
                ["🔗", "Link"],
              ].map(([icon, name]) => (
                <button
                  key={name}
                  type="button"
                  className={`category-btn ${
                    category === name ? "active" : ""
                  }`}
                  onClick={() => setCategory(name)}
                >
                  <span>{icon}</span>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* CARD HEADER */}

          <div className="card-header">
            <div>
              <h2>Analyze suspicious content</h2>
              <p>Paste the message you want ScamShield to check.</p>
            </div>

            <span className="secure-badge">🔒 Private</span>
          </div>

          {/* TEXT INPUT */}

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Example:

Congratulations! You have won ₹50,000.
Pay ₹499 processing fee immediately to claim
your prize. Click the link below...`}
          />

          {/* INPUT FOOTER */}

          <div className="input-footer">
            <span>{text.length} characters</span>

            <div className="button-group">
              <button className="clear-btn" onClick={clearAll}>
                Clear
              </button>

              <button
                className="analyze-btn"
                onClick={analyzeMessage}
                disabled={loading}
              >
                {loading ? "Analyzing..." : "🔍 Analyze Message"}
              </button>
            </div>
          </div>

          {/* ERROR */}

          {error && <div className="error">{error}</div>}
        </section>

        {/* RESULTS */}

        {result && (
          <section className="result-section">
            {/* RISK HEADER */}

            <div className={`risk-card ${result.risk_level.toLowerCase()}`}>
              <div className="risk-icon">
                {result.risk_level === "HIGH"
                  ? "🚨"
                  : result.risk_level === "MEDIUM"
                    ? "⚠️"
                    : "✅"}
              </div>

              <div>
                <p className="result-label">THREAT LEVEL</p>

                <h2>{result.risk_level} RISK</h2>

                <p>{result.scam_type}</p>
              </div>

              <div className="score-container">
                <div className="score">
                  <strong>{result.risk_score}</strong>
                  <span>/100</span>
                </div>

                <div className="risk-meter">
                  <div
                    className="risk-meter-fill"
                    style={{
                      width: `${result.risk_score}%`,
                    }}
                  ></div>
                </div>

                <div className="risk-meter-labels">
                  <span>LOW</span>
                  <span>MEDIUM</span>
                  <span>HIGH</span>
                </div>
              </div>
            </div>

            {/* RESULT GRID */}

            <div className="result-grid">
              {/* RED FLAGS */}

              <div className="result-card">
                <div className="result-card-title">
                  🚩 <span>Red Flags</span>
                </div>

                <ul>
                  {result.red_flags.map((flag, index) => (
                    <li key={index}>{flag}</li>
                  ))}
                </ul>
              </div>

              {/* EXPLANATION */}

              <div className="result-card">
                <div className="result-card-title">
                  🧠 <span>Why this was flagged</span>
                </div>

                <p className="explanation">{result.explanation}</p>

                <div className="tactic-box">
                  <div className="tactic-label">🎯 Manipulation tactic</div>

                  <strong>{result.manipulation_tactic}</strong>
                </div>
              </div>

              {/* ACTIONS */}

              <div className="result-card actions-card">
                <div className="result-card-title">
                  🛡️ <span>What you should do</span>
                </div>

                <ul className="safe-list">
                  {result.recommended_actions.map((action, index) => (
                    <li key={index}>{action}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* FEATURES */}

        <section className="features">
          <div>
            <span>🤖</span>
            <h3>AI Analysis</h3>
            <p>Detects suspicious patterns and scam tactics.</p>
          </div>

          <div>
            <span>🚩</span>
            <h3>Explainable Results</h3>
            <p>Understand exactly why content was flagged.</p>
          </div>

          <div>
            <span>🛡️</span>
            <h3>Safety First</h3>
            <p>Get practical actions to protect yourself.</p>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer>
        <p>ScamShield • AI-assisted scam awareness tool</p>

        <p>Always verify suspicious information independently.</p>
      </footer>
    </div>
  );
}

export default App;
