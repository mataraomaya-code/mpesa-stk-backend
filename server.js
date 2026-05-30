const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Home route (checks if server is running)
app.get("/", (req, res) => {
  res.send("M-Pesa STK Backend is LIVE");
});

// STK PUSH TEST ROUTE (no real M-Pesa yet)
app.post("/stkpush", (req, res) => {
  const phone = req.body.phone;

  res.json({
    success: true,
    message: "Backend working",
    phone: phone
  });
});

// Callback route (for M-Pesa later)
app.post("/callback", (req, res) => {
  console.log("Callback received:", req.body);
  res.json({ ResultCode: 0, ResultDesc: "OK" });
});

// IMPORTANT: Render port fix
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
