const express = require("express");
const app = express();

// --- Middleware 1: Logging ---
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// --- Middleware 2: Bearer Token Authentication ---
function checkToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization header missing or incorrect" });
  }

  const token = authHeader.split(" ")[1];
  if (token !== "mysecrettoken") {
    return res.status(403).json({ message: "Invalid token" });
  }

  next();
}

// --- Routes ---
app.get("/public", (req, res) => {
  res.send("This is a public route. No authentication required.");
});

app.get("/protected", checkToken, (req, res) => {
  res.send("You have accessed a protected route with a valid Bearer token!");
});

// --- Start Server ---
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
