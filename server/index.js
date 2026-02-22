import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

app.get("/", (req, res) => {
  res.send("Codalyze Backend Running with Groq");
});

app.post("/analyze", async (req, res) => {
  try {
    const { language, code } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }

    const completion = await openai.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
You are a senior software engineer.

STRICT INSTRUCTIONS:
- Use ONLY Markdown.
- Every section MUST start with "## ".
- Do NOT write plain text headings.
- Do NOT write "Code Quality Rating:" inline.
- Follow structure EXACTLY.

Format exactly like this:

## Code Quality Rating
<rating with short explanation>

## Strengths
- bullet point
- bullet point

## Issues
- bullet point
- bullet point

## Suggestions
- bullet point
- bullet point

## Refactored Code
\`\`\`${language}
<improved code>
\`\`\`

Analyze this code:

${code}
`,
        },
      ],
    });

    res.json({
      result: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("Groq Error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(8000, () => {
  console.log("Server running on port 8000");
});
