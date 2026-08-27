const positiveWords = [
  "excelente", "bueno", "buena", "genial", "rápido", "rápida",
  "satisfecho", "satisfecha", "feliz", "amable", "recomiendo",
  "calidad", "perfecto", "perfecta", "agradable"
];

const negativeWords = [
  "malo", "mala", "pésimo", "pésima", "lento", "lenta",
  "insatisfecho", "insatisfecha", "problema", "problemas",
  "queja", "deficiente", "terrible", "demora", "demorado"
];

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function countMatches(text, dictionary) {
  return dictionary.reduce(
    (total, word) => total + (text.includes(normalizeText(word)) ? 1 : 0),
    0
  );
}

// Clasificador demostrativo. La arquitectura permite reemplazarlo
// posteriormente por un modelo de NLP/IA sin modificar el controlador.
function analyzeSentiment(comment) {
  const normalized = normalizeText(comment);
  const positiveScore = countMatches(normalized, positiveWords);
  const negativeScore = countMatches(normalized, negativeWords);

  if (positiveScore > negativeScore) return "Positivo";
  if (negativeScore > positiveScore) return "Negativo";
  return "Neutral";
}

module.exports = { analyzeSentiment };
