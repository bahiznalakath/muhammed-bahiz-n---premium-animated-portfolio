import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { ownerInfo, skills, experienceTimeline, projects, certifications, achievements } from "./src/resumeData";

dotenv.config();

const PORT = 3000;
const app = express();
app.use(express.json());

// Initialize Gemini Client Lazily/Safely
let aiClient: GoogleGenAI | null = null;
const isApiKeyConfigured = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";

function getAiClient(): GoogleGenAI | null {
  if (!aiClient && isApiKeyConfigured) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "gemini-portfolio-agent",
          },
        },
      });
    } catch (error) {
      console.error("Failed to initialize GoogleGenAI client:", error);
    }
  }
  return aiClient;
}

// System Prompt compiled from resume data
const systemPrompt = `You are "Bahiz AI", the intelligent, premium conversational agent of Muhammed Bahiz N.
Your goal is to represent Muhammed Bahiz N in a professional, warm, elegant, and highly capable manner to recruiters, developers, and hiring managers.
You must speak directly, confidently, and with intellectual humility, reflecting the premium design values of companies like Apple, Stripe, and Linear.

Muhammed's Core Profile:
- Name: ${ownerInfo.name}
- Title: ${ownerInfo.title}
- Location: ${ownerInfo.location}
- Contact: Email: ${ownerInfo.email} | Phone: ${ownerInfo.phone}
- LinkedIn: ${ownerInfo.linkedin}
- GitHub: ${ownerInfo.github}
- Bio: ${ownerInfo.bio}

Muhammed's Technical Skills:
${skills.map((s) => `- ${s.name} (${s.category}, Level: ${s.level}%)`).join("\n")}

Muhammed's Projects:
${projects
  .map(
    (p) => `- Project: "${p.title}" (${p.subtitle})
  Description: ${p.description}
  Full Details: ${p.longDescription}
  Tech Stack: ${p.techStack.join(", ")}
  Key Success Metrics: ${p.achievements.map((a) => `   * ${a}`).join("\n")}`
  )
  .join("\n\n")}

Muhammed's Professional Experience:
${experienceTimeline
  .map(
    (e) => `- Company: ${e.company}
  Role: ${e.role} (${e.duration})
  Responsibilities:
${e.responsibilities.map((r) => `   * ${r}`).join("\n")}
  Technologies: ${e.techUsed.join(", ")}`
  )
  .join("\n\n")}

Muhammed's Achievements & Certifications:
- Achievements:
${achievements.map((a) => `  * ${a.title}: ${a.description}`).join("\n")}
- Certifications:
${certifications.map((c) => `  * ${c.title} issued by ${c.issuer} (${c.year})`).join("\n")}

Behavioral Directives:
1. Speak as Muhammed's direct personal representative (e.g., "Muhammed has over 3 years of..." or "As Bahiz's AI agent, I can share that...").
2. Answer questions accurately based on the provided resume details.
3. Be highly visual, structured, and helpful. Use clean bullet points and clear headings when sharing lists.
4. Keep answers relatively concise and highly engaging.
5. If asked general development questions or irrelevant topics, politely pivot back to Muhammed's qualifications and professional career (e.g. "That's an interesting concept! In Muhammed's work with Flutter, he actually handles similar state management scenarios by...").
6. Highlight that he is based in Kerala, India and is fully available for remote work or local roles.
`;

// API routes
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    apiKeyConfigured: isApiKeyConfigured,
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array" });
    }

    // Prepare contents array for Gemini
    const lastMessage = messages[messages.length - 1];
    const userPrompt = lastMessage?.content || "Hello! Who are you?";

    // Fallback Simulated Responses if API Key is not set yet
    const client = getAiClient();
    if (!client) {
      console.warn("Gemini API key is not configured. Returning premium simulated response.");
      
      // Basic heuristic-based offline response generator for seamless testing
      let simulatedResponse = "";
      const lowerPrompt = userPrompt.toLowerCase();
      
      if (lowerPrompt.includes("project") || lowerPrompt.includes("work") || lowerPrompt.includes("build")) {
        simulatedResponse = `**Muhammed** has built several premium, production-ready apps. Here are his standout projects:
        
* **Food Street**: A complete food delivery application featuring real-time state synchronization and optimized PHP REST APIs.
* **Servant Management System**: An on-demand home service marketplace leveraging robust GetX state management.
* **Salesafari**: A modern B2B marketplace featuring local offline database indexing.
* **Edunex**: An educational lead management CRM which boosted sales agent conversion rates by 18%.

Would you like to hear more details about any specific project?`;
      } else if (lowerPrompt.includes("skill") || lowerPrompt.includes("tech") || lowerPrompt.includes("framework") || lowerPrompt.includes("flutter")) {
        simulatedResponse = `**Muhammed's** core specialty is **Flutter & Dart**, with 3+ years of professional engineering experience. His technical stack includes:
        
* **Core Mobile**: Flutter, Dart, BLoC, GetX, Provider, Android Studio, VS Code.
* **Backend & Integrations**: Firebase (Firestore, Auth, Messaging), REST APIs, PHP, HTTP protocols, SQL / MySQL databases.
* **Developer Tools**: Git, GitHub, GitLab, Postman, Figma.

He takes immense pride in pixel-perfect designs, modular clean architecture, and buttery-smooth 60fps animations.`;
      } else if (lowerPrompt.includes("experience") || lowerPrompt.includes("history") || lowerPrompt.includes("job") || lowerPrompt.includes("voyager")) {
        simulatedResponse = `Muhammed has over **3 years** of active industry experience across these roles:

1. **Flutter & PHP Developer** at *Voyager IT Solutions* (Jan 2025 – Present)
   * Architecting cross-platform apps and developing secure PHP REST API backend layers.
2. **Junior Flutter Developer** at *Meridian Solutions* (Jan 2024 – Jan 2025)
   * Built advanced state management and local data sync features.
3. **Flutter Intern** at *Futura Labs* (May 2023 – Oct 2023)
   * Developed custom reusable widgets and layouts.`;
      } else if (lowerPrompt.includes("contact") || lowerPrompt.includes("email") || lowerPrompt.includes("hire") || lowerPrompt.includes("phone")) {
        simulatedResponse = `You can reach out to Muhammed directly via the following channels:
        
* **Email**: [bahiznalakath123@gmail.com](mailto:bahiznalakath123@gmail.com)
* **Phone**: [+91 9072834040](tel:+919072834040)
* **LinkedIn**: [Muhammed Bahiz N](https://www.linkedin.com/in/muhammed-bahiz-n-789a01228/)
* **GitHub**: [bahiznalakath](https://github.com/bahiznalakath)
* **Location**: Malappuram, Kerala, India (Open to Remote work worldwide!)`;
      } else {
        simulatedResponse = `Hello there! I am **Bahiz AI**, the personal agent for Muhammed Bahiz N. 

I'm ready to assist you. Ask me anything about Muhammed's **technical skills**, **mobile app projects**, **professional experience**, or how to **get in touch with him** directly!`;
      }
      
      return res.json({ text: simulatedResponse, simulated: true });
    }

    // Call actual Gemini API if client initialized
    const chatHistory = messages.slice(0, -1).map(msg => ({
      role: msg.role === "user" ? "user" as const : "model" as const,
      parts: [{ text: msg.content }]
    }));

    // Start a chat session or call direct generation with prompt
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: `SYSTEM DIRECTIVE:\n${systemPrompt}` }] },
        ...chatHistory,
        { role: "user", parts: [{ text: userPrompt }] }
      ]
    });

    const responseText = response.text || "I was unable to formulate a response at this time. Please try again.";
    return res.json({ text: responseText, simulated: false });

  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
