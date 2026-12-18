//Conversations.jsx;

import { useEffect, useState } from "react";

function Conversations({ user, setUser, setAuthStatus, setAuthView }) {
  const [conversationSummaries, setConversationSummaries] = useState(null);
  const [conversationThread, setConversationThread] = useState(
    "No conversation selected",
  );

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
        console.table(data);
        // manipulate data / store data in state
      } catch (error) {
        console.error(error);
        // TODO - set error state, for UI?
      }
    }
    getConversationSummaries();
  }, []);

  // useEffect(() => {
  //   async function getConversationThread() {
  //     try {
  //       const response = await fetch(
  //         "http://localhost:3000/api/conversations",
  //         { credentials: "include" },
  //       );

  //       if (response.status === 401) {
  //         //TODO: redirect to login
  //         return;
  //       }
  //       if (!response.ok) {
  //         throw new Error(`Failed to load conversations: ${response.status}`);
  //       }
  //       const data = await response.json();

  //       setConversationSummaries(data);
  //       console.table(data);
  //       // manipulate data / store data in state
  //     } catch (error) {
  //       console.error(error);
  //       // TODO - set error state, for UI?
  //     }
  //   }
  //   getConversationThread();
  // }, []);

  async function getConversationThread(conversationId) {
    alert("test the machine " + conversationId);

    try {
      const response = await fetch(
        `http://localhost:3000/api/conversations/thread/${conversationId}`,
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
      console.table(data);

      const isUser = data.author?.id === user.id;
      console.log(data.author?.id);
      console.log(user.id);
      console.log(isUser);

      setConversationThread(data);
    } catch (error) {
      console.error(error);
      // TODO - set error state, for UI?
    }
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

          {/* <div className="main">
            <div className="messagePanel">
              {conversationThread?.messages?.map((message) => (

                
                <div key={message.id} className="message">
                  {message.author.displayName !== user.displayName && (
                    <strong> {message.author?.displayName}</strong>
                  )}

                  {message.author.displayName === user.displayName ? (
                    <p className="userMessage">{message.messageText}</p>
                  ) : (
                    <p className="otherPartyMessage">{message.messageText}</p>
                  )}
                </div>
              ))}
            </div> */}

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
                <div className="newMessageInput">
                  <textarea
                    className="newMessageInputBox"
                    placeholder="Message"
                  ></textarea>
                  <button>Send</button>
                </div>
              )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Conversations;
