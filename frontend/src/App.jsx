import { useEffect, useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import StatsCards from "./components/StatsCards";
import { createFeedback, fetchFeedback, fetchStats } from "./services/api";

function App() {
  const [feedback, setFeedback] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    positive: 0,
    negative: 0,
    neutral: 0
  });
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const [feedbackData, statsData] = await Promise.all([
        fetchFeedback(),
        fetchStats()
      ]);
      setFeedback(feedbackData);
      setStats(statsData);
      setError("");
    } catch {
      setError("No fue posible conectar con el servidor.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(data) {
    await createFeedback(data);
    await loadData();
  }

  return (
    <main className="container">
      <header className="header">
        <div>
          <span className="eyebrow">SMARTFEEDBACK AI</span>
          <h1>Análisis de comentarios</h1>
          <p>Clasifica opiniones de clientes y consulta indicadores de satisfacción.</p>
        </div>
      </header>

      {error && <div className="alert">{error}</div>}

      <StatsCards stats={stats} />

      <section className="grid">
        <FeedbackForm onSubmit={handleSubmit} />
        <FeedbackList feedback={feedback} />
      </section>
    </main>
  );
}

export default App;
