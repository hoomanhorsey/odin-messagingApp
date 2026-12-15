import conversationRepository from "../repositories/conversationRepository.js";

async function getConversationSummaries(userId) {
  console.log("reached the conversation service");
  return await conversationRepository.getConversationSummaries(userId);
}

export default {
  getConversationSummaries,
};
