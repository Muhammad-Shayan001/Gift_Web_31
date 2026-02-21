import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function generateFootballerImage(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A high-quality, cinematic, 3D animated style illustration of a handsome footballer. ${prompt}. Dramatic stadium lighting, vibrant colors, heroic pose, romantic atmosphere.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error generating image:", error);
  }
  // Fallback to a high-quality placeholder if generation fails or key is missing
  return `https://picsum.photos/seed/${encodeURIComponent(prompt)}/800/800`;
}
