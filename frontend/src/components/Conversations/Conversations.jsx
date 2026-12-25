//Conversations.jsx;

import { useState } from "react";

import ConversationSummaryList from "./ConversationSummaryList.jsx";
import ConversationThread from "./ConversationThread.jsx";
import SendMessageForm from "./SendMessageForm.jsx";

function Conversations({ user, setUser, setScreen }) {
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
        <div>
          {user.displayName} {user.id}
        </div>

        <div className="conversationLayout">
          <div className="sidebar">
            <div className="sidebarTitle">Chats</div>

            <div>
              <button onClick={() => setScreen("newConversation")}>
                Start a new conversation
              </button>{" "}
            </div>

            <ConversationSummaryList
              getConversationThread={getConversationThread}
            />
          </div>

          <div className="main">
            <ConversationThread
              conversationThread={conversationThread}
              user={user}
            />
            <div className="messagePanel"></div>
            // Displays 'no conversation selected' if the conversation thread is
            empty
            {typeof conversationThread === "string" && (
              <div>{conversationThread} </div>
            )}
            <SendMessageForm sendMessage={sendMessage} />
            {typeof conversationThread === "object" &&
              conversationThread !== null && (
                <SendMessageForm sendMessage={sendMessage} />
              )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Conversations;
