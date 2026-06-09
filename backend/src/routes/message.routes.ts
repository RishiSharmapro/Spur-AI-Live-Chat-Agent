import { Router } from "express";
import { prisma } from "../lib/prisma.js";

const router = Router();

/*
CREATE MESSAGE
POST /messages
*/
router.post("/", async (req, res) => {
  try {
    const { conversationId, sender, text } = req.body;

    if (!conversationId || !sender || !text) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    const message = await prisma.message.create({
      data: {
        conversationId,
        sender,
        text,
      },
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create message",
    });
  }
});

/*
GET ALL MESSAGES OF A CONVERSATION
GET /conversations/:id/messages
*/
router.get("/conversation/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const messages = await prisma.message.findMany({
      where: {
        conversationId: id,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch messages",
    });
  }
});

export default router;