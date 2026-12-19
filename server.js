import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
res.json({ message: "Crispydouble Backend is Live!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
console.log("Server running on port " + PORT);
});
