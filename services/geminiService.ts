
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

// Inisialisasi AI secara lazy untuk memastikan API_KEY selalu terbaru
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getScienceExplanation = async (query: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Jelaskan fenomena sains berikut dengan cara yang menarik dan mudah dimengerti untuk pelajar: ${query}`,
      config: {
        systemInstruction: "Anda adalah asisten sains yang ramah dan ahli dalam menjelaskan fenomena alam dengan bahasa Indonesia yang baik dan benar.",
        temperature: 0.7,
      },
    });
    return response.text || "Maaf, saya tidak bisa menemukan penjelasan untuk itu saat ini.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Terjadi masalah teknis. Silakan coba beberapa saat lagi.";
  }
};

export const getLatestScienceNews = async (): Promise<{text: string, sources: any[]}> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Berikan 3 ringkasan singkat berita sains terbaru di dunia bulan ini dalam bahasa Indonesia.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    return {
      text: response.text || "Informasi berita tidak tersedia.",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("News Search Error:", error);
    return { text: "Gagal memuat berita sains terbaru.", sources: [] };
  }
};

export const generateScienceImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A vibrant, high-quality educational scientific illustration of: ${prompt}. Cinematic lighting, 4k, digital art style.` }]
      },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });

    const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    if (part?.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
};

export const generateQuiz = async (category: string): Promise<QuizQuestion[]> => {
  try {
    const ai = getAI();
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
    
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    return [];
  }
};

export const getRandomScienceFact = async (): Promise<{title: string, content: string}> => {
  try {
    const ai = getAI();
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
    return JSON.parse(response.text || '{"title": "Fakta", "content": "Memuat..."}');
  } catch (error) {
    return {
      title: "Gravitasi",
      content: "Di luar angkasa, Astronot bisa bertambah tinggi karena tulang belakang mereka meregang tanpa tekanan gravitasi."
    };
  }
};
