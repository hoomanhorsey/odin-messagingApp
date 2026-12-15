import conversationRepository from "../repositories/conversationRepository.js";

async function getConversations(user) {
  console.log("reached the conversation service");
  return await conversationRepository.getConversations(user);
}

export default {
  getConversations,
};
