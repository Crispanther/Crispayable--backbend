import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let wallets = {};

app.get("/", (req, res) => {
res.json({ message: "Crispydouble Backend is Live!" });
});

app.post("/api/wallet/create", (req, res) => {
const { name, phone } = req.body;
if (!wallets[phone]) {
wallets[phone] = { name: name, phone: phone, balance: 0, history: [] };
}
res.json(wallets[phone]);
});

app.get("/api/wallet/:phone", (req, res) => {
const w = wallets[req.params.phone];
if (!w) return res.json({ balance: 0, history: [] });
res.json(w);
});

app.post("/api/topup", (req, res) => {
const { phone, amount } = req.body;
if (!wallets[phone]) return res.json({ error: "No wallet" });
wallets[phone].balance += amount;
wallets[phone].history.unshift("TOP UP +" + amount);
res.json(wallets[phone]);
});

app.post("/api/send", (req, res) => {
const { from, to, amount } = req.body;
if (!wallets[from]) return res.json({ error: "No wallet" });
if (wallets[from].balance < amount) return res.json({ error: "Balance haitoshi" });
wallets[from].balance -= amount;
wallets[from].history.unshift("SENT -" + amount + " to " + to);
if (wallets[to]) {
wallets[to].balance += amount;
wallets[to].history.unshift("RECEIVED +" + amount + " from " + from);
}
res.json(wallets[from]);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
console.log("Server running on port " + PORT);
});
