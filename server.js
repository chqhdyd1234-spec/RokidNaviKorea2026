
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Rokid Navi Korea Server is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "한국어 내비게이션 서버 연결 성공!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
