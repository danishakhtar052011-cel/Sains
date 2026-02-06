
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getScienceExplanation = async (query: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Jelaskan fenomena sains berikut dengan cara yang menarik dan mudah dimengerti untuk pelajar: ${query}`,
      config: {
        systemInstruction: "Anda adalah asisten sains yang ramah dan ahli dalam menjelaskan fenomena alam dengan bahasa Indonesia yang baik dan benar.",
        temperature: 0.7,
      },
    });
    return response.text || "Maaf, saya tidak bisa menemukan penjelasan untuk itu.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Terjadi kesalahan saat menghubungi asisten AI kami.";
  }
};

export const getLatestScienceNews = async (): Promise<{text: string, sources: any[]}> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Berikan 3 ringkasan singkat berita atau penemuan sains terbaru di dunia bulan ini dalam bahasa Indonesia.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    return {
      text: response.text || "",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    return { text: "Gagal memuat berita terbaru.", sources: [] };
  }
};

export const generateScienceImage = async (prompt: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A high-quality scientific illustration of: ${prompt}. Cinematic lighting, highly detailed, educational style.` }]
      },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};

export const generateQuiz = async (category: string): Promise<QuizQuestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Buatkan 5 soal kuis pilihan ganda tentang ${category} dalam bahasa Indonesia.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { 
                type: Type.INTEGER, 
                description: "Indeks dari jawaban yang benar (0-3)" 
              },
              explanation: { type: Type.STRING }
            },
            required: ["question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    return [];
  }
};

export const getRandomScienceFact = async (): Promise<{title: string, content: string}> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Berikan satu fakta sains yang menakjubkan dan singkat dalam bahasa Indonesia.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING }
          },
          required: ["title", "content"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return {
      title: "Cahaya Matahari",
      content: "Cahaya Matahari membutuhkan waktu sekitar 8 menit 20 detik untuk sampai ke Bumi."
    };
  }
};
