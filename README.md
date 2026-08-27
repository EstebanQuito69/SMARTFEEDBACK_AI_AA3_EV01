# SmartFeedback AI — GA7-220501096-AA3-EV01

Módulo web de análisis de comentarios de clientes para el proyecto SmartFeedback AI.

## Tecnologías
- Frontend: React + Vite
- Backend: Node.js + Express
- Lenguaje: JavaScript
- Versionamiento: Git/GitHub

## Módulo desarrollado
**Análisis de comentarios:** permite registrar un comentario, clasificarlo en positivo, negativo o neutral mediante un servicio de análisis de texto y consultar indicadores del conjunto de comentarios.

## Estructura
```text
SMARTFEEDBACK_AI_AA3_EV01/
├── backend/
│   └── src/
│       ├── controllers/
│       ├── routes/
│       ├── services/
│       └── utils/
├── frontend/
│   └── src/
│       ├── components/
│       ├── services/
│       └── styles/
└── README.md
```

## Requisitos
- Node.js 18 o superior
- npm
- Git

## Ejecución del backend
```bash
cd backend
npm install
npm run dev
```
API disponible en `http://localhost:3001`.

## Ejecución del frontend
En otra terminal:
```bash
cd frontend
npm install
npm run dev
```
Aplicación disponible en la URL mostrada por Vite, normalmente `http://localhost:5173`.

## Endpoints
- `GET /api/health` — verifica el estado de la API.
- `GET /api/feedback` — consulta los comentarios.
- `POST /api/feedback` — registra y analiza un comentario.
- `GET /api/feedback/stats` — obtiene indicadores de sentimiento.

## Versionamiento
Inicializar y publicar:
```bash
git init
git add .
git commit -m "feat: implementar modulo de analisis de comentarios"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

> Reemplace `URL_DEL_REPOSITORIO` por la URL real del repositorio de GitHub.

## Evidencia
La carpeta está preparada para comprimirse como:
`ANDREY_CANO_GA7_AA3_EV01.zip`
