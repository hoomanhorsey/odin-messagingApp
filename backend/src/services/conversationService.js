import conversationRepository from "../repositories/conversationRepository.js";

async function getConversationSummaries(userId) {
  console.log("reached the conversation service");
  return await conversationRepository.getConversationSummaries(userId);
}

async function getConversationThread(conversationId, userId) {
  console.log("reached the conversation service, thread");
  return await conversationRepository.getConversationThread(
    conversationId,
    userId,
  );
}

async function sendMessage(conversationId, userId, messageText) {
  return await conversationRepository.sendMessage(
    conversationId,
    userId,
    messageText,
  );
}

export default {
  getConversationSummaries,
  getConversationThread,
  sendMessage,
};
