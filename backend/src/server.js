const express = require("express");
const cors = require("cors");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware para permitir solicitudes del frontend y recibir JSON.
app.use(cors());
app.use(express.json());

// Rutas principales de la API.
app.use("/api/feedback", feedbackRoutes);

// Endpoint de comprobación del servicio.
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "SmartFeedback AI API"
  });
});

// Manejo básico de errores de JSON mal formado.
app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ message: "El JSON enviado no es válido." });
  }
  next(err);
});

app.listen(PORT, () => {
  console.log(`SmartFeedback AI API ejecutándose en http://localhost:${PORT}`);
});
