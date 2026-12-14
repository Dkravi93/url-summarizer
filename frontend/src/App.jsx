import { useState } from "react";

const API = import.meta.env.API_URL || "https://url-summarizer-zeta.vercel.app";

export default function App() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(`${API}/api/summarize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(typeof data.detail === "string" ? data.detail : "Enter a valid URL.");
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof TypeError ? "Could not reach the server." : err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Page summarizer</h1>
      <p>Paste a link to an article and get the short version.</p>
      <form onSubmit={handleSubmit}>
        <input
          aria-label="Page URL"
          placeholder="https://example.com/article"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <button disabled={loading || !url.trim()}>Summarize</button>
      </form>
      <div aria-live="polite">
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {result && (
          <article>
            <h2>{result.title || "Summary"}</h2>
            <p className="summary">{result.summary}</p>
          </article>
        )}
      </div>
    </main>
  );
}
