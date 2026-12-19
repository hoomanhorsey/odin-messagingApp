import conversationService from "../services/conversationService.js";
console.log("conversation controller called");

async function getConversationSummaries(req, res) {
  try {
    const conversationSummaries =
      await conversationService.getConversationSummaries(req.user.id);
    res.status(200).json(conversationSummaries);
  } catch (error) {
    console.error("getConversationSummaries failed: ", error);
    res.status(500).json({ error: "Failed to load conversations" });
  }
}

async function getConversationThread(req, res) {
  const conversationId = parseInt(req.params.conversationId);

  try {
    const conversationThread = await conversationService.getConversationThread(
      conversationId,
      req.user.id,
    );

    res.status(200).json(conversationThread);
  } catch (error) {
    console.error("getConversationThread failed: ", error);
    res.status(500).json({ error: "Failed to load conversation thread" });
  }
}

async function sendMessage(req, res) {
  const { messageText } = req.body;

  console.log(messageText);

  console.log(req.params.conversationId);

  const conversationId = parseInt(req.params.conversationId);
  const userId = req.user.id;

  try {
    const messageSent = await conversationService.sendMessage(
      conversationId,
      userId,
      messageText,
    );
  } catch (error) {}
}

async function createConversation(req, res) {
  // TODO: insertlogic
}
async function deleteConversation(req, res) {
  // TODO: insertlogic
}
// async function getConversations(req, res) {
//   const { displayName, email, password } = req.body;
//   console.log("hello signup");

//   try {
//     const passwordHash = await bcrypt.hash(password, 10);
//     await authService.createUser({
//       displayName,
//       email,
//       passwordHash,
//     });

//     res
//       .status(201)
//       .json({ message: "Signup received", displayName: displayName });
//   } catch (error) {
//     if (error.statusCode) {
//       console.log(error.statusCode);
//       return res.status(error.statusCode).json({ message: error.message });
//     }

//     console.error("Sign up failed:", error);
//     res.status(500).json({ message: "Signup failed" });
//   }
// }

export default {
  getConversationSummaries,
  getConversationThread,
  sendMessage,
  createConversation,
  deleteConversation,
};
