import { prisma } from "../../lib/prisma.js";

async function getConversations() {
  console.log("reached the convo repository");
}
// async function createUser({ displayName, email, passwordHash }) {
//   console.log("add logic to put new user in database");
//   console.log(displayName, email);

//   try {
//     return await prisma.user.create({
//       data: {
//         displayName,
//         email,
//         passwordHash,
//       },
//     });
//   } catch (error) {
//     if (error.code === "P2002") {
//       console.log("duplicate error", error.code, error.message);
//       const fields = error.meta?.target ?? [];
//       const message = fields.includes("email")
//         ? "Email already registered"
//         : "Username already taken";
//       const err = new Error(message, { cause: error });
//       err.statusCode = 409;
//       throw err;
//     }
//     throw error;
//   }
// }

// async function findUser(email) {
//   return await prisma.user.findUnique({
//     where: { email },
//     select: { id: true, email: true, displayName: true, passwordHash: true },
//   });
// }

// async function findUserById(id) {
//   return await prisma.user.findUnique({
//     where: { id },
//     select: { id: true, displayName: true },
//   });
// }

export default {
  getConversations,
};
