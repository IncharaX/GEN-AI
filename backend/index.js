const express = require("express");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/quiz", async (req, res) => {
  const { topic, numQuestions = 5, difficulty = "medium" } = req.body;

  if (!topic) {
    return res.status(400).json({ error: "topic is required" });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are a quiz generator. Return valid JSON with this exact structure:
{
  "topic": "<topic>",
  "difficulty": "<difficulty>",
  "questions": [
    {
      "question": "What is the capital of France?",
      "options": ["Berlin", "Madrid", "Paris", "Rome"],
      "answer": "Paris"
    }
  ]
}
Rules:
- Generate exactly the requested number of multiple-choice questions.
- Each question must have exactly 4 options as full descriptive text (NOT just "A", "B", "C", "D").
- The "answer" field must be the exact text of the correct option from the "options" array.`,
        },
        {
          role: "user",
          content: `Generate ${numQuestions} ${difficulty} difficulty quiz questions about: ${topic}`,
        },
      ],
    });

    const quiz = JSON.parse(completion.choices[0].message.content);
    res.json(quiz);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to generate quiz" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Quiz API running on http://localhost:${PORT}`);
});