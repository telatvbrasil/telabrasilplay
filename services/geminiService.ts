
import { GoogleGenAI } from "@google/genai";

// Ensure you have your API_KEY in an environment variable
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

export async function generateMarketingContent(topic: string): Promise<string> {
    if (!apiKey) {
        return "Erro: A chave da API Gemini não está configurada. Defina a variável de ambiente API_KEY.";
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Gere um anúncio de marketing curto e empolgante para uma plataforma de jogos sobre: "${topic}". Faça-o conciso e envolvente para os jogadores. Inclua uma chamada para ação.`,
            config: {
                temperature: 0.7,
                topP: 1,
                topK: 1,
            }
        });
        
        return response.text;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        if (error instanceof Error) {
           return `Ocorreu um erro ao gerar o conteúdo: ${error.message}`;
        }
        return "Ocorreu um erro desconhecido ao gerar o conteúdo.";
    }
}