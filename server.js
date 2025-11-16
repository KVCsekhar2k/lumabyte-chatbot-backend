// server.js
const express = require("express");
const cors = require("cors");
const {
  createNewSession,
  getSessionById,
  getAllSessions,
  addMessageToSession
} = require("./mockData");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Lumibyte Mock Chat API is running" });
});

// GET /api/sessions
// Returns a list of all mock session IDs/titles for the sidebar.
app.get("/api/sessions", (req, res) => {
  const sessions = getAllSessions();
  res.json(sessions);
});

// GET /api/new-chat
// Returns a new, unique mock session ID.
app.get("/api/new-chat", (req, res) => {
  const session = createNewSession();
  res.json({
    id: session.id,
    title: session.title,
    createdAt: session.createdAt
  });
});

// GET /api/session/:id
// Returns the full mock conversation history for a given session ID.
app.get("/api/session/:id", (req, res) => {
  const { id } = req.params;
  const session = getSessionById(id);

  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }

  res.json(session);
});

// POST /api/chat/:id
// Accepts a user question and returns a mock structured (tabular) response.
app.post("/api/chat/:id", (req, res) => {
  const { id } = req.params;
  const { question } = req.body;

  if (!question || question.trim() === "") {
    return res.status(400).json({ error: "Question is required" });
  }

  const message = addMessageToSession(id, question);

  if (!message) {
    return res.status(404).json({ error: "Session not found" });
  }

  res.json(message);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
