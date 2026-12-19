javascript
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const CONSUMER_KEY = process.env.CONSUMER_KEY;
const CONSUMER_SECRET = process.env.CONSUMER_SECRET;
const PASSKEY = process.env.PASSKEY;
const SHORTCODE = "600000";
async function getToken() {
  const auth = Buffer.from(CONSUMER_KEY + ":" + CONSUMER_SECRET).toString('base64');
  const res = await axios.get("https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials", {
    headers: { Authorization: "Basic " + auth }
  });
  return res.data.access_token;
}
app.post('/stk', async (req, res) => {
  try {
    const { phone, amount } = req.body;
    const token = await getToken();
    const timestamp = new Date().toISOString().replace(/[-:T.]/g, '').slice(0,14);
    const password = Buffer.from(SHORTCODE + PASSKEY + timestamp).toString('base64');
    const resp = await axios.post("https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest", {
      BusinessShortCode: SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: amount,
      PartyA: phone,
      PartyB: SHORTCODE,
      PhoneNumber: phone,
      CallBackURL: "https://example.com/callback",
      AccountReference: "CrisPayable",
      TransactionDesc: "CrisPayable Payment"
    }, { headers: { Authorization: "Bearer " + token } });
    res.json(resp.data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
app.get('/', (req, res) => res.send("CrisPayable Backend Iko Sawa!"));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running on " + PORT));
