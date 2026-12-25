import { useEffect, useState } from "react";

function ConversationSummaryList({ conversationId }) {
  const [conversationSummaries, setConversationSummaries] = useState(null);

  useEffect(() => {
    async function getConversationSummaries() {
      try {
        const response = await fetch(
          "http://localhost:3000/api/conversations/summaries",
          { credentials: "include" },
        );

        if (response.status === 401) {
          //TODO: redirect to login
          return;
        }
        if (!response.ok) {
          throw new Error(`Failed to load conversations: ${response.status}`);
        }
        const data = await response.json();

        setConversationSummaries(data);
        // manipulate data / store data in state
      } catch (error) {
        console.error(error);
        // TODO - set error state, for UI?
      }
    }
    getConversationSummaries();
  }, []);

  async function getConversationThread(conversationSummaries) {
    try {
      const response = await fetch(
        `http://localhost:3000/api/conversations/${conversationId}/messages`,
        { credentials: "include" },
      );
      if (response.status === 401) {
        //TODO: redirect to login
        return;
      }
      if (!response.ok) {
        throw new Error(`Failed to load conversations: ${response.status}`);
      }

      const data = await response.json();
      setConversationThread(data);
    } catch (error) {
      console.error(error);
      //   TODO - set error state, for UI?
    }
  }

  return (
    <div>
      {conversationSummaries?.map((conversation) => (
        <div
          key={conversation.id}
          className="conversationSummary"
          onClick={() => getConversationThread(conversation.id)}
        >
          <strong className="conversationSummaryTitle">
            {conversation.id ?? "Untitled"}
          </strong>
          <p className="conversationSummaryPreview">
            {conversation.messages[0]?.messageText ?? "No messages yet"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ConversationSummaryList;
