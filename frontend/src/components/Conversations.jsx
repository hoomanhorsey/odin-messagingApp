//Conversations.jsx;

import { useEffect, useState } from "react";

function formatTimeStamp(isoString) {
  return new Date(isoString).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Conversations({
  user,
  setUser,
  setAuthStatus,
  setAuthView,
  setAppView,
}) {
  const [conversationSummaries, setConversationSummaries] = useState(null);
  const [conversationThread, setConversationThread] = useState(
    "No conversation selected",
  );

  const sendMessage = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const messageText = formData.get("messageText");
    alert(messageText);

    try {
      const response = await fetch(
        `http://localhost:3000/api/conversations/${conversationThread.id}/messages`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messageText }),
        },
      );
      if (response.ok) {
        const data = await response.json();
        console.log("deal with the sent message response.");
        console.table(data);
        form.reset();
        await getConversationThread(conversationThread.id);
      }
    } catch (error) {
      console.error("Send message failed", error);
    }
  };

  const submitLogout = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        console.log("user set as null");
        setAuthStatus("loggedOut");
        setAuthView("login");
        setUser(null);
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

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

  async function getConversationThread(conversationId) {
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
      // TODO - set error state, for UI?
    }
  }

  async function newConversation() {
    alert("newconversation");
    try {
    } catch (error) {}
  }

  return (
    <>
      <div className="fade-in">
        <div>"This is the Conversations component"</div>
        <div>{user.displayName}</div>
        <div> userId - {user.id}</div>
        <div>
          <button type="button" onClick={submitLogout}>
            Log out
          </button>
        </div>

        <div className="conversationLayout">
          <div className="sidebar">
            <div className="sidebarTitle">Chats</div>
            <div>
              <button onClick={() => setAppView("newConversation")}>
                Start a new conversation
              </button>{" "}
            </div>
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
          </div>

          <div className="main">
            <div className="messagePanel">
              {conversationThread?.messages?.map((message) => {
                const isUser = message.author?.id === user.id;

                return (
                  <div
                    key={message.id}
                    className={`message ${isUser ? "userMessage" : "otherPartyMessage"}`}
                  >
                    {!isUser && (
                      <strong>
                        {message.author?.displayName ?? "Deleted user"}
                      </strong>
                    )}
                    <p>{formatTimeStamp(message.createdAt)}</p>

                    <p>{message.messageText}</p>
                  </div>
                );
              })}
            </div>

            {typeof conversationThread === "string" && (
              <div>{conversationThread} </div>
            )}

            {typeof conversationThread === "object" &&
              conversationThread !== null && (
                <form onSubmit={sendMessage} className="newMessageInput">
                  <textarea
                    id="messageText"
                    name="messageText"
                    type="text"
                    className="newMessageInputBox"
                    placeholder="Message"
                  ></textarea>
                  <button>Send</button>
                </form>
              )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Conversations;
