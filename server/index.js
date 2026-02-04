import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

const GROQ_API_KEY = process.env.GROQ_API_KEY;

if (!GROQ_API_KEY) {
  console.error("❌ Missing GROQ_API_KEY");
  process.exit(1);
}

app.post("/generate-summary", async (req, res) => {
  const { notes } = req.body;

  if (!notes || !notes.trim()) {
    return res.status(400).json({ error: "Notes are required" });
  }
  console.log("Received notes for summary:", notes);
  try {
    const bodyData = JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content: "Summarize the text in 20 words or fewer."
            },
            {
              role: "user",
              content: notes
            }
          ],
          max_tokens: 60,
          temperature: 0.1
        })
        console.log("Request body for Groq:", bodyData);    
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: bodyData
      }
    );

    const data = await response.json();
    console.log("Groq response data:", data);
    // Optional debug (remove later)
    // console.log("Groq JSON:", JSON.stringify(data, null, 2));

    if (!data.choices?.length) {
      console.error("Groq error payload:", data);
      return res.status(500).json({ error: "Groq failed" });
    }

    let summary = data.choices[0].message.content.trim();

    // Hard enforce 20 words
    summary = summary.split(/\s+/).slice(0, 20).join(" ");

    res.json({ summary });
  } catch (err) {
    console.error("Groq error:", err);
    res.status(500).json({ error: "AI summary failed" });
  }
});

app.listen(5000, () => {
  console.log("✅ Backend running on port 5000");
});
