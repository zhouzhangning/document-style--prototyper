import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload bounds for scanning higher resolution base64 screenshot crops
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// -------------------------------------------------------------
// AI CLIENT CONFIGURATION - OpenAI-Compatible Multi-Provider
// -------------------------------------------------------------
// Supports: DeepSeek, Qwen, 腾讯混元, 硅基流动(SiliconFlow), OpenAI, etc.
// All providers use OpenAI-compatible Chat Completions API format.

// Text generation client (default: DeepSeek)
const textClient = new OpenAI({
  apiKey: process.env.API_KEY || "",
  baseURL: process.env.API_BASE_URL || "https://api.deepseek.com",
});

// Vision/image analysis client (default: 硅基流动 SiliconFlow - aggregates vision models)
// Can also point to: DashScope (Qwen-VL), 腾讯混元, OpenAI, etc.
const visionClient = new OpenAI({
  apiKey: process.env.VISION_API_KEY || process.env.API_KEY || "",
  baseURL: process.env.VISION_API_BASE_URL || process.env.API_BASE_URL || "https://api.deepseek.com",
});

// Model name configuration
const TEXT_MODEL = process.env.TEXT_MODEL || "deepseek-chat";
const VISION_MODEL = process.env.VISION_MODEL || TEXT_MODEL; // fallback to text model if no dedicated vision model

// Log configuration on startup
console.log("📋 AI Configuration:");
console.log(`   Text Model:    ${TEXT_MODEL} @ ${process.env.API_BASE_URL || "https://api.deepseek.com"}`);
console.log(`   Vision Model:  ${VISION_MODEL} @ ${process.env.VISION_API_BASE_URL || process.env.API_BASE_URL || "https://api.deepseek.com"}`);

// -------------------------------------------------------------
// API ENDPOINTS
// -------------------------------------------------------------

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Document Style Prototyper API is live",
    config: {
      textModel: TEXT_MODEL,
      visionModel: VISION_MODEL,
    },
  });
});

// Direct ZIP download endpoint for local deployment code assets
app.get("/api/download-zip", (req, res) => {
  const filePath = path.join(process.cwd(), "document_style_prototyper_source.zip");
  if (fs.existsSync(filePath)) {
    res.setHeader("Content-Disposition", "attachment; filename=document_style_prototyper_source.zip");
    res.setHeader("Content-Type", "application/zip");
    res.download(filePath, "document_style_prototyper_source.zip");
  } else {
    res.status(404).send("❌ 部署包临时不可用，请重新联系后台生成。");
  }
});

/**
 * 1. Analyze Style Endpoint
 * Accepts an image (base64) or written layout metadata and reverse-engineers a coherent style profile.
 * Uses the VISION client/model for image analysis capability.
 */
app.post("/api/analyze-style", async (req, res) => {
  try {
    const { imageBase64, mimeType, description } = req.body;

    const systemPrompt = `You are an elite corporate brand director and digital typographer. Your goal is to analyze the document layout image or textual description provided by the user, and reverse-engineer a highly accurate visual style specification (JSON structure) that allows us to replicate its corporate aesthetic.

Focus on:
1. Precise hex color mapping (primary brand identifier, secondary accent, muted background fills, callout highlights).
2. Typography scales, weight, family pairings (Serif, Clean Sans-serif, modern technical geometric).
3. Border and line divider rhythm.
4. Structural layout padding densities and line heights.
5. Accents (e.g. left decorative side-marks, footer layouts).

You MUST respond strictly with a valid JSON object matching this schema:
{
  "themeName": "A fitting professional title for this analyzed style",
  "primaryColor": "The core brand color hex code, e.g. #0F172A",
  "secondaryColor": "The secondary text/header/accent color hex code, e.g. #3F83F8",
  "accentColor": "An highlight accent color hex code for borders or notes, e.g. #F59E0B",
  "backgroundColor": "The canvas/paper color hex code (must be text-readable, e.g. #F8FAFC or #FFFFFF)",
  "textColor": "The body text color hex code (typically custom dark gray, e.g. #1E293B or #334155)",
  "fontSans": "The generic sans-serif font pairing class or name, e.g. 'Inter' or 'Montserrat' or 'Space Grotesk'",
  "fontSerif": "The serif font pairing if applicable, or empty string if fully modern sans, e.g. 'Georgia' or 'Playfair Display'",
  "headingFontPreference": "'sans' or 'serif' or 'mono'",
  "bodyFontPreference": "'sans' or 'serif'",
  "paddingDensity": "'compact' or 'standard' or 'spacious'",
  "headerStyle": "'line' (bordered page-top header) or 'minimal' (just spaced text) or 'box' (shaded band) or 'none'",
  "footerStyle": "'page-only' (simple page number) or 'with-date' (date + page info) or 'none'",
  "dividerStyle": "'thick-accent' or 'thin-gray' or 'double' or 'dashed'",
  "accentBarPosition": "'left-border' (border accent on pages) or 'top-page' (top thematic color bar) or 'bottom-header' or 'none'",
  "editorialFocus": "A high-quality 2-3 sentence commentary outlining why this layout works visually (its secret sauce, visual grid, or rhythm), to serve as direct inspiration."
}

IMPORTANT: Return ONLY the JSON object, no markdown formatting, no code fences, no explanation text.`;

    // Build message content array
    const contentParts: any[] = [];

    // Add text prompt
    let userText = "Analyze the document layout style and extract the visual specification.";
    if (description) {
      userText += `\nUser description of the PDF style to clone: "${description}"`;
    }

    // If image provided, use vision-capable multimodal format
    if (imageBase64) {
      contentParts.push({
        type: "image_url",
        image_url: {
          url: `data:${mimeType || "image/png"};base64,${imageBase64}`,
          detail: "high",
        },
      });
      contentParts.push({
        type: "text",
        text: userText,
      });
    } else {
      contentParts.push({
        type: "text",
        text: userText,
      });
    }

    const response = await visionClient.chat.completions.create({
      model: VISION_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: contentParts },
      ],
      temperature: 0.1,
      response_format: { type: "json_object" },
    });

    const text = response.choices[0]?.message?.content || "{}";
    // Strip markdown code fences if present (some models wrap JSON in ```json ... ```)
    const cleanedText = text.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "").trim();
    const parsedStyle = JSON.parse(cleanedText);
    res.json({ success: true, style: parsedStyle });
  } catch (error: any) {
    console.error("Style analysis error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to analyze document style" });
  }
});

/**
 * 2. Generate Specimen Content Endpoint
 * Generates custom structured corporate document mock content (e.g. brief, RFP, policy, technical doc) matching
 * a target theme structure. Uses TEXT client/model.
 */
app.post("/api/generate-content", async (req, res) => {
  try {
    const { prompt, documentType, styleProfile } = req.body;

    const systemPrompt = `You are an expert technical content writer and executive report writer.`;

    const userPrompt = `Generate a comprehensive, realistic, and highly professional corporate document specimen of type: "${documentType || "Analytical Report"}".
The content should be styled or written for a topic requested by the user: "${prompt || "Enterprise Architecture Standards & Strategic Roadmap"}".

IMPORTANT FORMATTING RULES:
1. Write in clear, logical Markdown.
2. Structure the text elegantly with headings (# H1, ## H2, ### H3), lists, quotes, and visual items.
3. Include at least one structured table with mock data relevant to the topic.
4. Include a special decorative box or warning callout block using typical blockquote brackets \`> [!NOTE]\` or regular \`>\` blockquotes to demonstrate callout styling.
5. Provide strong executive-quality substance, NOT repetitive dummy text. Make it read like a genuine multi-million dollar corporate asset.
6. The specimen MUST include:
   - A Header block representing the document metadata.
   - An Executive Summary.
   - Core Strategic Pillars / Analytical sections.
   - A descriptive key performance matrix table.
   - A conclusion roadmap.

Do NOT output HTML. Output pure, clean, markdown text that we can render beautifully in our document canvas matching style profile: ${JSON.stringify(styleProfile)}.`;

    const response = await textClient.chat.completions.create({
      model: TEXT_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
    });

    res.json({ success: true, markdown: response.choices[0]?.message?.content || "" });
  } catch (error: any) {
    console.error("Content generation error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to generate specimen text" });
  }
});

// -------------------------------------------------------------
// VITE OR STATIC SERVING MIDDLEWARE
// -------------------------------------------------------------
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("⚡ Vite development server middleware integrated");
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("📦 Production static assets configured from dist/");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Document Style Prototyper running on http://localhost:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to bootstrap server:", err);
});
