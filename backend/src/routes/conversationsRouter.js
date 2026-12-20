import { Router } from "express";

import conversationController from "../controllers/conversationController.js";

const conversationRouter = Router();

conversationRouter.get(
  "/summaries",
  conversationController.getConversationSummaries,
);
conversationRouter.get(
  "/:conversationId/messages",
  conversationController.getConversationThread,
);

conversationRouter.post(
  "/:conversationId/messages",
  conversationController.sendMessage,
);

conversationRouter.post("/", conversationController.createConversation);

conversationRouter.delete("/", conversationController.deleteConversation);

export default conversationRouter;
