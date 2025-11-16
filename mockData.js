// mockData.js

const { v4: uuidv4 } = require("uuid");

// In-memory sessions store (no DB)
const sessions = [];

// Create a new session and return it
function createNewSession() {
  const id = uuidv4();
  const newSession = {
    id,
    title: `Session ${sessions.length + 1}`,
    createdAt: new Date().toISOString(),
    messages: []
  };
  sessions.push(newSession);
  return newSession;
}

// Find session by ID
function getSessionById(id) {
  return sessions.find((s) => s.id === id);
}

// Return just a list of sessions for sidebar
function getAllSessions() {
  return sessions.map(({ id, title, createdAt }) => ({
    id,
    title,
    createdAt
  }));
}

// Create a dummy answer with tabular data
function generateMockAnswer(question) {
  // Random number helpers
  const randInt = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const randPercentage = () => randInt(1, 20) + "%";

  // Random trend arrow
  const trendSymbol = () => (Math.random() > 0.5 ? "↑" : "↓");

  // Generate random metrics
  const table = {
    columns: ["Metric", "Value", "Trend"],
    rows: [
      {
        Metric: "Users",
        Value: randInt(500, 5000).toLocaleString(),
        Trend: `${trendSymbol()} ${randPercentage()}`
      },
      {
        Metric: "Sessions",
        Value: randInt(200, 3000).toLocaleString(),
        Trend: `${trendSymbol()} ${randPercentage()}`
      },
      {
        Metric: "Bounce Rate",
        Value: randInt(20, 80) + "%",
        Trend: `${trendSymbol()} ${randPercentage()}`
      },
      {
        Metric: "Page Views",
        Value: randInt(1000, 10000).toLocaleString(),
        Trend: `${trendSymbol()} ${randPercentage()}`
      },
      {
        Metric: "Avg. Time on Site",
        Value: randInt(1, 5) + " min",
        Trend: `${trendSymbol()} ${randPercentage()}`
      }
    ]
  };

  const description = `Here is the latest auto-generated analytics summary for: "${question}"`;

  return { description, table };
}


// Add a message to a session
function addMessageToSession(sessionId, question) {
  const session = getSessionById(sessionId);
  if (!session) return null;

  const answer = generateMockAnswer(question);

  const message = {
    id: uuidv4(),
    question,
    answer,
    createdAt: new Date().toISOString()
  };

  session.messages.push(message);
  return message;
}

// Seed initial sessions (optional)
function seedSessions() {
  if (sessions.length > 0) return;

  const s1 = createNewSession();
  addMessageToSession(s1.id, "Show me yesterday's analytics summary");

  const s2 = createNewSession();
  addMessageToSession(s2.id, "Give me a report of key KPIs");
}

seedSessions();

module.exports = {
  createNewSession,
  getSessionById,
  getAllSessions,
  addMessageToSession
};
