import { useState } from "react";
import "./App.css";

function App() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleReview = async () => {
    if (!code.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        "https://code-review-backend-ade2.onrender.com/api/ai/review-code",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ code }),
        }
      );

      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError("Failed to connect to backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* LEFT PANEL */}
      <div className="editor">
        <textarea
          placeholder="Paste your code here..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button onClick={handleReview} disabled={loading}>
          {loading ? "Reviewing..." : "Review"}
        </button>
      </div>

      {/* RIGHT PANEL */}
      <div className="output">
        {!result && !loading && <p>No review yet</p>}

        {loading && <p>Reviewing code...</p>}

        {error && <p className="error">{error}</p>}

        {result && (
          <>
            {result.verdict && (
              <h2>
                {result.verdict === "Bad Code"
                  ? "❌ Bad Code"
                  : "✅ Good Code"}
              </h2>
            )}

            {Array.isArray(result.issues) && (
              <>
                <h3>Issues</h3>
                <ul>
                  {result.issues.map((issue, idx) => (
                    <li key={idx}>{issue}</li>
                  ))}
                </ul>
              </>
            )}

            {Array.isArray(result.recommendations) && (
              <>
                <h3>Recommendations</h3>
                <ul>
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </>
            )}

            {result.improvedCode && (
              <>
                <h3>Improved Code</h3>
                <pre>{result.improvedCode}</pre>
              </>
            )}

            {result.review && (
              <>
                <h3>AI Review</h3>
                <pre style={{ whiteSpace: "pre-wrap" }}>
                  {result.review}
                </pre>
              </>
            )}
          </>
        )}
      </div>

      {/* FOOTER */}
      <div className="footer-credit">
        Developed by{" "}
        <a
          href="https://www.linkedin.com/in/vshreyansharma"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          Shreyan Sharma
        </a>
        {" • "}
        <a
          href="https://github.com/shreyan-77"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}

export default App;
