import conversationService from "../services/conversationService.js";
console.log("conversation controller called");

async function getConversationSummaries(req, res) {
  console.log("conversationController called");
  console.table(req.user);

  try {
    const conversationSummaries =
      await conversationService.getConversationSummaries(req.user.id);
    res.status(200).json(conversationSummaries);
  } catch (error) {
    console.error("getConversationSummaries failed: ", error);
    res.status(500).json({ error: "Failed to load conversations" });
  }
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
  createConversation,
  deleteConversation,
};
