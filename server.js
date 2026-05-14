const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/chat", async (req, res) => {
  try {
    const msg = req.body.message;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama3-70b-8192",
        messages: [{ role: "user", content: msg }]
      },
      {
        headers: {
          Authorization: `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`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({ reply: response.data.choices[0].message.content });
  } catch (e) {
    res.json({ reply: "Error: API key check karo" });
  }
});

app.listen(3000, () => console.log("Server running"));