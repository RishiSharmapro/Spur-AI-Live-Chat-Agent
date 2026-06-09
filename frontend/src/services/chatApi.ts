import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

export const sendMessage = async (message: string, conversationId?: string) => {
    const response = await api.post("/chat/message", {
        message,
        conversationId,
    })
    return response.data;
};

export const getConversation = async (conversationId: string) => {
    const response = await api.get(`/chat/conversation/${conversationId}`);
    return response.data;
}