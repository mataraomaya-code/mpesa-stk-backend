const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const CONSUMER_KEY = "YOUR_KEY";
const CONSUMER_SECRET = "YOUR_SECRET";
const PASSKEY = "YOUR_PASSKEY";
const SHORTCODE = "174379";

// Get token
async function getToken() {
  const auth = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString("base64");

  const res = await axios.get(
    "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
    { headers: { Authorization: `Basic ${auth}` } }
  );

  return res.data.access_token;
}

// STK PUSH
app.post("/stkpush", async (req, res) => {
  const phone = req.body.phone;

  const token = await getToken();

  const timestamp = new Date().toISOString().replace(/[-T:.Z]/g, "").slice(0, 14);
  const password = Buffer.from(SHORTCODE + PASSKEY + timestamp).toString("base64");

  const response = await axios.post(
    "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
    {
      BusinessShortCode: SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: 10,
      PartyA: phone,
      PartyB: SHORTCODE,
      PhoneNumber: phone,
      CallBackURL: "https://YOUR-RENDER-URL.onrender.com/callback",
      AccountReference: "Survey",
      TransactionDesc: "Survey Payment"
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  res.json({ message: "STK Push sent" });
});

// CALLBACK
app.post("/callback", (req, res) => {
  console.log(req.body);
  res.json({ ResultCode: 0, ResultDesc: "OK" });
});

// START SERVER
app.listen(3000, () => console.log("Server running"));
