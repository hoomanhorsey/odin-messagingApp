import { prisma } from "../../lib/prisma.js";

async function getConversationSummaries(userId) {
  console.log("reached the convo repository");
  try {
    const conversationSummaries = await prisma.conversation.findMany({
      where: {
        memberships: { some: { userId } },
      },
      select: {
        id: true,
        name: true,
        createdAt: true,

        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { messageText: true, createdAt: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return conversationSummaries;
  } catch (error) {
    console.error("Failed to fetch conversations", error);
    throw error;
  }
}

async function getConversationThread(conversationId, userId) {
  try {
    const conversationThread = await prisma.conversation.findUnique({
      where: {
        id: conversationId,
        memberships: {
          some: { userId: userId },
        },
      },

      select: {
        id: true,
        name: true,
        createdAt: true,

        messages: {
          orderBy: { createdAt: "asc" },
          select: {
            id: true,
            messageText: true,
            createdAt: true,
            author: {
              select: { id: true, displayName: true, avatar: true },
            },
          },
        },
      },
    });
    return conversationThread;
  } catch (error) {
    console.error("Failed to fetch conversation thread", error);
    throw error;
  }
}

async function sendMessage(conversationId, userId, messageText) {
  console.log("it got to the repo");

  try {
    const messageResult = await prisma.message.create({
      data: {
        messageText: messageText,
        conversationId: conversationId,
        authorId: userId,
      },
    });
    return messageResult;
  } catch (error) {
    console.error("Failed to send message", error);
    throw error;
  }
}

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
  getConversationSummaries,
  getConversationThread,
  sendMessage,
};
