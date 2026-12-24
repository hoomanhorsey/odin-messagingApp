import { useEffect, useState } from "react";

import "./App.css";

import Signup from "./components/Signup.jsx";
import Login from "./components/Login.jsx";
import Logout from "./components/Conversations/Logout.jsx";
import Profile from "./components/Profile.jsx";
import Conversations from "./components/Conversations/Conversations.jsx";

function App() {
  // const [count, setCount] = useState(0)

  const [authStatus, setAuthStatus] = useState("loggedOut");
  // "checking" | "loggedIn" | "loggedOut" | "error"
  const [authView, setAuthView] = useState("login");
  // "login" | "signup" (only used when loggedOut)
  const [appView, setAppView] = useState("conversations");
  // 'conversations" | 'newConversation' |  "profile" (only used when logged in)

  const [user, setUser] = useState(null);

  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("http://localhost:3000/api/auth/me", {
          credentials: "include",
        });

        if (response.status === 401) {
          setAuthStatus("loggedOut");
          return;
        }
        if (!response.ok) {
          throw new Error(`Session check failed: ${response.status}`);
        }
        const data = await response.json();
        setUser(data.user);
        console.log(data.user);
        setAuthStatus("loggedIn");
      } catch (error) {
        console.error("Could not check session:", error);
        setAuthStatus("error");
      }
    }
    checkSession();
  }, []);

  if (authStatus === "checking") return <p>Checking session....</p>;

  if (authStatus === "error") return <p>Could not connect to the server.</p>;

  if (authStatus === "loggedOut") {
    return authView === "login" ? (
      <>
        <p>Auth status: {authStatus}</p>
        <Login
          setUser={setUser}
          setAuthView={setAuthView}
          setAuthStatus={setAuthStatus}
          setAppView={setAppView}
        />
      </>
    ) : (
      <>
        <p>Auth status: {authStatus}</p>
        <Signup setAuthView={setAuthView} />
      </>
    );
  }

  if (authStatus === "loggedIn") {
    return appView === "conversations" ? (
      <>
        <p>Auth status: {authStatus}</p>
        <p>App view status: {appView}</p>
        <Logout
          setAuthStatus={setAuthStatus}
          setAuthView={setAuthView}
          setUser={setUser}
        />
        <Conversations
          user={user}
          setUser={setUser}
          setAuthStatus={setAuthStatus}
          setAuthView={setAuthView}
          setAppView={setAppView}
        />
      </>
    ) : (
      <>
        <p>App view status: {appView}</p>

        <p>Auth status: {authStatus}</p>

        <Profile />
      </>
    );
  }

  return (
    <>
      <p>Auth status: {authStatus}</p>
      <Signup setAuthView={setAuthView} />
    </>
  );
}

export default App;
