import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Toy } from "./types";

// Mock responses for when no API key is provided
const MOCK_ADVICE = [
    "This toy is great for keeping your pet active!",
    "Perfect for mental stimulation and reducing boredom.",
    "A durable choice for enthusiastic chewers.",
    "Soft and comforting, ideal for nap time.",
    "Encourages natural hunting instincts safely."
];

// Get API Key from environment variables
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const generateToyAdvice = async (
    apiKeyOverride: string | null, // Kept for backward compat but largely unused now
    toy: Toy,
    petType: 'dog' | 'cat' | 'other'
): Promise<string> => {
    const keyToUse = API_KEY || apiKeyOverride;

    if (!keyToUse) {
        // Return a mock response if no key
        await new Promise(resolve => setTimeout(resolve, 1000)); // Fake delay
        return `(Mock AI Mode): ${MOCK_ADVICE[Math.floor(Math.random() * MOCK_ADVICE.length)]} \n\nTip: Add a VITE_GEMINI_API_KEY to your .env file for real insights!`;
    }

    try {
        const genAI = new GoogleGenerativeAI(keyToUse);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
        Act as a pet expert. Explain briefly (max 2 sentences) why the "${toy.name}" (${toy.category}) is a good choice for a ${petType}.
        The toy description is: "${toy.description}".
        Focus on the benefits for the pet.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "I'm having trouble thinking right now. Please check your API Key or try again later.";
    }
};

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

export const sendChatMessage = async (history: ChatMessage[], newMessage: string): Promise<string> => {
    const keyToUse = API_KEY;

    if (!keyToUse) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        return "I am in Mock Mode because no API Key was found in .env. I can't really chat yet! 🐶";
    }

    try {
        const genAI = new GoogleGenerativeAI(keyToUse);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const chat = model.startChat({
            history: history.map(h => ({
                role: h.role,
                parts: [{ text: h.text }]
            })),
            generationConfig: {
                maxOutputTokens: 150,
            },
        });

        const result = await chat.sendMessage(newMessage);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Chat Error:", error);
        return "Sorry, I encountered an error. Please try again.";
    }
};

