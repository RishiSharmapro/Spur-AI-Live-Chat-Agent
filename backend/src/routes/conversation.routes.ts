import { Router } from "express";
import { prisma } from "../lib/prisma.js";

const router = Router();

/*
CREATE CONVERSATION
POST /conversations
*/
router.post("/", async (_, res) => {
  try {
    const conversation = await prisma.conversation.create({
      data: {},
    });

    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create conversation",
    });
  }
});

/*
GET CONVERSATION
GET /conversations/:id
*/
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const conversation = await prisma.conversation.findUnique({
      where: {
        id,
      },
      include: {
        messages: true
      }
    });

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found",
      });
    }

    res.json(conversation);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch conversation",
    });
  }
});

export default router;