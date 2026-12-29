//Conversations.jsx;

import { useState } from "react";

import ConversationSummaryList from "./ConversationSummaryList.jsx";
import ConversationThread from "./ConversationThread.jsx";
import NewConversation from "./NewConversation";
import SendMessageForm from "./SendMessageForm.jsx";

// import Profile from "./Profile.jsx";

function Conversations({ user, setScreen }) {
  const [conversationThread, setConversationThread] = useState(null);
  const [sideBarView, setSideBarView] = useState("summaries");
  // 'summaries' | 'newConversation' | 'profile'

  async function sendMessage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(event.currentTarget);
    const messageText = formData.get("messageText");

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
  }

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
      setSideBarView("newConversation");
      //TODO
    } catch (error) {}
  }

  let sidebarContent;

  if (sideBarView === "newConversation") {
    sidebarContent = <NewConversation />;
  } else if (sideBarView === "profile") {
    sidebarContent = <Profile user={user} />;
  } else {
    sidebarContent = (
      <ConversationSummaryList getConversationThread={getConversationThread} />
    );
  }

  return (
    <div className="fade-in">
      <p>
        {user.displayName} {user.id}
      </p>

      <div className="conversationLayout">
        <aside className="sidebar">
          <div className="sidebarTitle">Chats</div>
          SideBarView = {sideBarView}
          <div>
            <button onClick={() => setSideBarView("newConversation")}>
              Start a new conversation
            </button>
          </div>
          {/* <ConversationSummaryList
            getConversationThread={getConversationThread}
          />
          <NewConversation /> */}
          {sidebarContent}
        </aside>

        <main className="main">
          {conversationThread ? (
            <>
              <ConversationThread
                conversationThread={conversationThread}
                user={user}
              />
              <SendMessageForm sendMessage={sendMessage} />
            </>
          ) : (
            <p>Select a conversation to view messages</p>
          )}
        </main>
      </div>
    </div>
  );
}

export default Conversations;
