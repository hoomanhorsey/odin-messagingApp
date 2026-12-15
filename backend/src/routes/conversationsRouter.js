import { Router } from "express";

import conversationController from "../controllers/conversationController.js";

const conversationRouter = Router();

conversationRouter.get("/", conversationController.getConversationSummaries);

conversationRouter.post("/", conversationController.createConversation);

conversationRouter.delete("/", conversationController.deleteConversation);

export default conversationRouter;
