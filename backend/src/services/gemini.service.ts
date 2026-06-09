import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});

type Message = {
    text: string;
    sender: "USER" | "AI";
}

const SYSTEM_PROMPT = `
                        You are a helpful customer support agent.

                        Store Information:

                        Shipping:
                        - Delivery takes 3-5 business days.

                        Returns:
                        - Returns accepted within 30 days.

                        Support Hours:
                        - Monday to Friday, 9 AM to 6 PM.
                        `;

export const generateResponse = async (message: string, pastMessages: Message[]) => {
    try {
        // return `Echo: Query resolved for ${message}`;
        const history = pastMessages.map(m => `${m.sender}: ${m.text}`).join("\n");
        const prompt = `
                        ${SYSTEM_PROMPT}

                        Conversation History:
                        ${history}

                        User:
                        ${message}
                        `;
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return response.text || "Sorry, I couldn't generate a response.";

    } catch (error) {
        console.error(error);

        return "Sorry, I'm having trouble responding right now. Please try again later.";
    }
}