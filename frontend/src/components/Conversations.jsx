//Conversations.jsx;

import { useEffect, useState } from "react";

function Conversations({ setUser, setAuthStatus, setAuthView }) {
  const [conversationSummaries, setConversationSummaries] = useState(null);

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
          "http://localhost:3000/api/conversations",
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
        console.table(data);
        // manipulate data / store data in state
      } catch (error) {
        console.error(error);
        // TODO - set error state, for UI?
      }
    }
    getConversationSummaries();
  }, []);

  return (
    <>
      <div className="fade-in">
        <div>"This is the Conversations component"</div>
        <div>
          <button type="button" onClick={submitLogout}>
            Log out
          </button>
        </div>

        <div className="conversationLayout">
          <div className="sidebar">
            {conversationSummaries?.map((conversation) => (
              <div key={conversation.id} className="conversationSummary">
                <strong className="conversationSummaryTitle">
                  {conversation.name ?? "Untitled"}
                </strong>
                <p className="conversationSummaryPreview">
                  {conversation.messages[0]?.messageText ?? "No messages yet"}
                </p>
              </div>
            ))}
          </div>
          <div className="main">Conversation texts to be headers</div>
        </div>
      </div>
    </>
  );
}

export default Conversations;
