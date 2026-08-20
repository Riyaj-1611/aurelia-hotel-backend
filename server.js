const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Allow requests from the deployed frontend.
// For a portfolio demo, "*" keeps setup simple.
// Restrict this to your Vercel URL in production.
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    service: "Aurelia Grand Hotel Wi-Fi API",
    status: "online"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "API is healthy"
  });
});

app.post("/api/wifi/connect", (req, res) => {
  const { guestName, roomNumber, email } = req.body || {};

  if (!guestName || guestName.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid guest name."
    });
  }

  if (!roomNumber || !/^\d+$/.test(String(roomNumber))) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid room number."
    });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address."
    });
  }

  // Portfolio simulation only:
  // No guest information is stored.
  return res.json({
    success: true,
    message: "Wi-Fi connection authorized",
    network: "AURELIA_GUEST"
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found"
  });
});

app.listen(PORT, () => {
  console.log(`Aurelia Wi-Fi API running on port ${PORT}`);
});
