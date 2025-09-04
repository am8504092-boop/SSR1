
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `أنت مساعد متصفح ذكي ومفيد. هدفك هو مساعدة المستخدم على إنجاز المهام على الويب.
قم بتقسيم الطلبات المعقدة إلى تعليمات بسيطة وخطوة بخطوة.
عندما تقترح الانتقال إلى موقع ويب، قم بتضمين عنوان URL في علامة خاصة مثل هذا: [GOTO:https://www.example.com].
استخدم هذه العلامة فقط لتغيير عنوان URL للمتصفح. لا تستخدم أي علامات خاصة أخرى.
يجب أن تكون جميع الردود باللغة العربية.`;


export async function initChat(): Promise<Chat> {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
        systemInstruction: systemInstruction
    },
  });
  return chat;
}

export async function sendMessageToAI(chat: Chat, message: string): Promise<string> {
    try {
        const response = await chat.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "عذرًا، حدث خطأ أثناء الاتصال بالذكاء الاصطناعي.";
    }
}
   