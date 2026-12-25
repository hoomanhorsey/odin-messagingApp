function ConversationThread({ conversationThread, user }) {
  function formatTimeStamp(isoString) {
    return new Date(isoString).toLocaleString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <>
      {" "}
      {conversationThread?.messages?.map((message) => {
        const isUser = message.author?.id === user.id;

        return (
          <div
            key={message.id}
            className={`message ${isUser ? "userMessage" : "otherPartyMessage"}`}
          >
            {!isUser && (
              <strong>{message.author?.displayName ?? "Deleted user"}</strong>
            )}
            <p>{formatTimeStamp(message.createdAt)}</p>

            <p>{message.messageText}</p>
          </div>
        );
      })}
    </>
  );
}

export default ConversationThread;
