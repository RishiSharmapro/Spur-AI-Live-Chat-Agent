import express from "express";
import { prisma } from "./lib/prisma.js";
import conversationRoutes from "./routes/conversation.routes.js";
import messageRoutes from "./routes/message.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());


app.use("/conversations", conversationRoutes);
app.use("/messages", messageRoutes);
app.use("/chat", chatRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});