function FeedbackList({ feedback }) {
  return (
    <section className="card">
      <div className="section-heading">
        <div>
          <h2>Comentarios registrados</h2>
          <p className="muted">Resultado del análisis del módulo.</p>
        </div>
      </div>

      <div className="feedback-list">
        {feedback.map((item) => (
          <article className="feedback-item" key={item.id}>
            <div>
              <strong>{item.customer}</strong>
              <p>{item.comment}</p>
            </div>
            <span className={`badge ${item.sentiment.toLowerCase()}`}>
              {item.sentiment}
            </span>
          </article>
        ))}

        {!feedback.length && (
          <p className="muted">Todavía no hay comentarios registrados.</p>
        )}
      </div>
    </section>
  );
}

export default FeedbackList;
