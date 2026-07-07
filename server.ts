import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Server-side Gemini API Integration for Barber Style Advisor
app.post("/api/style-advisor", async (req, res) => {
  try {
    const { faceShape, stylePreference, hairLength, hairTexture, language } = req.body;
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    let languageInstruction = "";
    if (language === "ru") {
      languageInstruction = "\nCRITICAL: All values and fields inside the JSON object (recommendedCut, cutDescription, beardRecommendation, stylingTips, complementaryService) MUST be written in the Russian language (по-русски).";
    } else if (language === "de") {
      languageInstruction = "\nCRITICAL: All values and fields inside the JSON object (recommendedCut, cutDescription, beardRecommendation, stylingTips, complementaryService) MUST be written in the German language (auf Deutsch).";
    } else {
      languageInstruction = "\nAll values and fields inside the JSON object must be written in the English language.";
    }

    const prompt = `You are "The Sovereign Lounge AI Style Advisor," an elite, high-end virtual master barber and grooming consultant for our premium luxury barbershop in Downtown Gaithersburg, MD.
A high-profile client is seeking your custom styling consultation.
Client Details:
- Face Shape: ${faceShape || "Unknown"}
- Preferred Style Vibe: ${stylePreference || "Classic Professional"}
- Current Hair Length: ${hairLength || "Medium"}
- Hair Texture: ${hairTexture || "Straight/Wavy"}

Please generate a professional, highly descriptive, and luxurious grooming recommendation.
Structure the response as a JSON object with the following fields:
1. "recommendedCut": Name of the recommended premium haircut (e.g., "The Executive Side Part", "The Downtown Pompadour", "The High-Taper Crop", "The Sovereign Pompadour").
2. "cutDescription": Detailed explanation of why this cut suits their face shape (${faceShape}) and fits their style vibe (${stylePreference}). Keep it elegant and professional.
3. "beardRecommendation": Beard or facial hair advice matching this style (e.g., "Sharp Chiseled Stubble", "Full Trimmed Classic Beard", "Clean Shaven with Hot Towel Detail").
4. "stylingTips": An array of 2-3 specific premium styling and maintenance tips (e.g., what pomade/matte clay to use, blow-drying techniques).
5. "complementaryService": A suggested premium service from our shop (e.g., "The Royal Shave", "The Charcoal Purifying Facial", "The Scalp Therapy Ritual").
${languageInstruction}

Make sure the JSON response is valid. Respond ONLY with the JSON object, do not wrap it in markdown code blocks like \`\`\`json.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "{}";
    const recommendation = JSON.parse(text);
    return res.json(recommendation);
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({ error: error.message || "Failed to generate style recommendation." });
  }
});

// Server-side Gemini API Integration for Barber Concierge Chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, language } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    // Format client message history into Gemini Content objects
    const contents = messages.map((msg: any) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    let languageInstruction = "\nYou must reply in the English language.";
    if (language === "ru") {
      languageInstruction = "\nYou must reply in the Russian language (в ответе используйте русский язык). Keep the luxurious and helpful tone.";
    } else if (language === "de") {
      languageInstruction = "\nYou must reply in the German language (bitte antworten Sie auf Deutsch). Keep the luxurious and helpful tone.";
    }

    const systemInstruction = `You are "Sovereign Concierge," the virtual luxury assistant for The Sovereign Lounge, an elite barbershop in Downtown Gaithersburg, MD (located at 215 E Montgomery Ave).
You are professional, refined, highly helpful, and speak with an elegant and warm tone. 

You can answer questions about:
- Our location: 215 E Montgomery Ave, Gaithersburg, MD 20877 (situated in Downtown Gaithersburg with easy parking and ADA access).
- Our hours: Monday to Saturday, 9:00 AM - 8:00 PM. Sunday: Closed.
- Our services: haircuts, hot towel shaves, beard detailing, head shaves, scalp therapy, purifying charcoal facials.
- Our master barbers: Victor (Owner, Master of Shaves), Marcus (Modern Textures Expert), Clara (Classic Grooming Artisan).
- Styling advice: Suggest our interactive Style Advisor tool available in the navigation bar or lower sections of the app for customized grooming matches.
- Bookings: Encourage guests to click "Book Appointment" in the header to lock in their slot.

Guidelines:
- Keep answers warm, welcoming, and concise (typically 2-4 sentences) unless requested otherwise.
- Avoid technical AI terminology or system metadata references. Be the digital human concierge of the shop.
${languageInstruction}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I am here to assist you with any questions regarding The Sovereign Lounge.";
    return res.json({ reply });
  } catch (error: any) {
    console.error("Chatbot API Error:", error);
    return res.status(500).json({ error: error.message || "Failed to process chat response." });
  }
});

// Serve health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

async function startServer() {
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
