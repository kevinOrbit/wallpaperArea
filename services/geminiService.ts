import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateWallpaper = async (prompt: string): Promise<string> => {
  const ai = getClient();
  
  // Using the pro image model for high quality generation
  const model = 'gemini-3-pro-image-preview';

  const fullPrompt = `
    A high quality, photorealistic 4k desktop wallpaper.
    The layout must be strictly divided into 3 visual zones designed for organizing icons:
    1. A large distinct vertical section on the left side (approx 30% width).
    2. A horizontal section on the top right.
    3. A horizontal section on the bottom right.
    
    Theme: ${prompt}
    
    The sections should be subtly separated by lighting, glassomorphism, or panels, not harsh lines.
    Ensure the background is not too busy so icons are visible.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: fullPrompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: "1K" // Using 1K for speed/preview, could be 4K
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data received from Gemini");

  } catch (error) {
    console.error("Error generating wallpaper:", error);
    throw error;
  }
};