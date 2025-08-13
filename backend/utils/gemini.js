
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

// Load .env file
dotenv.config();



// 🔐 Get API key from environment variable
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✳️ For text-only doubts
export async function askGeminiTextOnly(prompt) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}

// ✳️ For image + optional text
export async function askGeminiWithImage( promptText = "",imageBase64, mimeType = "image/jpeg",) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

  const result = await model.generateContent({
    contents: [
      {
        parts: [
          { inlineData: { mimeType:mimeType, data: imageBase64 } },//imageBase64 : image data
          { text: promptText },
        ],
      },
    ],
  });

  const response = await result.response;
  return response.text();
}
