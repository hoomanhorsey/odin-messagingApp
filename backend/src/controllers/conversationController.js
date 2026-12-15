import conversationService from "../services/conversationService.js";
console.log("conversation controller called");

async function getConversations(req, res) {
  console.log("conversationController called");
  console.table(req.user);
  const conversations = await conversationService.getConversations(req.user);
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
  getConversations,
};
