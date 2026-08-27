const { analyzeSentiment } = require("../services/sentimentService");

// Datos temporales para demostrar el funcionamiento del módulo.
// En una versión posterior pueden persistirse en PostgreSQL.
const feedbackStore = [
  {
    id: 1,
    customer: "Cliente demo",
    comment: "Excelente atención y servicio, quedé muy satisfecho.",
    sentiment: "Positivo"
  },
  {
    id: 2,
    customer: "Cliente demo",
    comment: "El servicio fue lento y tuve una mala experiencia.",
    sentiment: "Negativo"
  }
];

function getFeedback(_req, res) {
  res.json(feedbackStore);
}

function createFeedback(req, res) {
  const { customer, comment } = req.body;

  if (!comment || !comment.trim()) {
    return res.status(400).json({
      message: "El comentario es obligatorio."
    });
  }

  const newFeedback = {
    id: Date.now(),
    customer: customer?.trim() || "Anónimo",
    comment: comment.trim(),
    sentiment: analyzeSentiment(comment)
  };

  feedbackStore.unshift(newFeedback);
  return res.status(201).json(newFeedback);
}

function getStats(_req, res) {
  const total = feedbackStore.length;
  const positive = feedbackStore.filter((item) => item.sentiment === "Positivo").length;
  const negative = feedbackStore.filter((item) => item.sentiment === "Negativo").length;
  const neutral = feedbackStore.filter((item) => item.sentiment === "Neutral").length;

  res.json({
    total,
    positive,
    negative,
    neutral
  });
}

module.exports = {
  getFeedback,
  createFeedback,
  getStats
};
