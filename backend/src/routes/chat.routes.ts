import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { generateResponse } from "../services/gemini.service.js";

const router = Router();

router.post("/message", async (req, res) => {
    try {
        const { message, conversationId } = req.body;

        const cleanMessage = message?.trim();
        if (!cleanMessage) {
            return res.status(400).json({
                message: "Message text is required",
            });
        }
        if (cleanMessage.length > 2000) {
            return res.status(400).json({
                message: "Message too long",
            });
        }

        if (conversationId) {
            const conversation = await prisma.conversation.findUnique({
                where: {
                    id: conversationId,
                },
            });

            if (!conversation) {
                return res.status(404).json({
                    message: "Conversation not found",
                });
            }
        }

        let id = conversationId || undefined;
        if (!conversationId) {
            const conversation = await prisma.conversation.create({ data: {} });
            id = conversation.id;
        }

        // retrieve past messages for context
        const pastMessages = await prisma.message.findMany({
            where: {
                conversationId: id,
            },
            orderBy: {
                createdAt: "asc",
            },
        });

        // saving the message to the database
        await prisma.message.create({
            data: {
                text: cleanMessage,
                conversationId: id,
                sender: "USER",
            },
        });


        const response = await generateResponse(cleanMessage, pastMessages);

        // save the response to the database
        await prisma.message.create({
            data: {
                text: response,
                conversationId: id,
                sender: "AI",
            },
        });

        res.status(201).json({ success: true, reply: response, conversationId: id });
    } catch (error) {
        console.error("Error handling chat message:", error);
        res.status(500).json({
            message: "Failed to create message",
        });
    }
});

router.get("/conversation/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const conversation = await prisma.conversation.findUnique({
            where: { id },
        });

        if (!conversation) {
            return res.status(404).json({
                message: "Conversation not found",
            });
        }

        const messages = await prisma.message.findMany({
            where: {
                conversationId: id,
            },
            orderBy: {
                createdAt: "asc",
            },
        });

        res.json({ success: true, messages });
    } catch (error) {
        console.error("Error fetching conversation messages:", error);
        res.status(500).json({
            message: "Failed to fetch messages",
        });
    }
});

export default router;
