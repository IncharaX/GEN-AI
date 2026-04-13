const API_BASE = "/api";

export async function generateQuiz({
  topic,
  numQuestions = 5,
  difficulty = "medium",
}) {
  const res = await fetch(`${API_BASE}/quiz`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, numQuestions, difficulty }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to generate quiz");
  }

  return res.json();
}
