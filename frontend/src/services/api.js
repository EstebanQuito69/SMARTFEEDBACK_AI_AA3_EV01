const API_URL = "http://localhost:3001/api/feedback";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json"
    },
    ...options
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Error en la solicitud.");
  }

  return response.json();
}

export function fetchFeedback() {
  return request(API_URL);
}

export function fetchStats() {
  return request(`${API_URL}/stats`);
}

export function createFeedback(data) {
  return request(API_URL, {
    method: "POST",
    body: JSON.stringify(data)
  });
}
