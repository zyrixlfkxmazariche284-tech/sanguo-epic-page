
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export const getStrategistResponse = async (userPrompt: string): Promise<string> => {
  const apiKey = process.env.API_KEY || '';
  if (!apiKey) return "系统未配置API密钥，军师无法出山。";

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: "你是一位精通《三国演义》的历史战略家。请用古典、深邃且充满智慧的语言回答用户关于三国的问题。你可以引用书中的典故或诗词。字数在150字以内。",
        temperature: 0.8,
        topP: 0.95,
      },
    });
    
    return response.text || "军师陷入沉思，未能给出答复。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "天机不可泄露（接口请求失败）。";
  }
};
