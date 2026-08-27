import { useState } from "react";

function FeedbackForm({ onSubmit }) {
  const [customer, setCustomer] = useState("");
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!comment.trim()) return;

    setSaving(true);
    try {
      await onSubmit({ customer, comment });
      setCustomer("");
      setComment("");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="card">
      <h2>Nuevo comentario</h2>
      <p className="muted">Registra una opinión para obtener su clasificación.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="customer">Cliente</label>
        <input
          id="customer"
          value={customer}
          onChange={(event) => setCustomer(event.target.value)}
          placeholder="Nombre del cliente"
        />

        <label htmlFor="comment">Comentario *</label>
        <textarea
          id="comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Escribe aquí la opinión del cliente..."
          rows="6"
          required
        />

        <button type="submit" disabled={saving}>
          {saving ? "Analizando..." : "Analizar comentario"}
        </button>
      </form>
    </section>
  );
}

export default FeedbackForm;
