import { useEffect, useState } from "react";

import "./App.css";

import Signup from "./components/Signup.jsx";
import Login from "./components/Login.jsx";
import Logout from "./components/Conversations/Logout.jsx";
import Profile from "./components/Profile.jsx";
import Conversations from "./components/Conversations/Conversations.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState("checking");
  // 'checking'
  //  'login' | 'signup' | 'conversations" | 'newConversation' |  "profile" (only used when logged in)

  // "login" | "signup" (only used when loggedOut) | loggedout

  // const [authStatus, setAuthStatus] = useState("loggedOut");
  // "checking" | "loggedIn" | "loggedOut" | "error"
  // const [authView, setAuthView] = useState("login");
  // "login" | "signup" (only used when loggedOut)
  // const [appView, setAppView] = useState("conversations");
  // 'conversations" | 'newConversation' |  "profile" (only used when logged in)

  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("http://localhost:3000/api/auth/me", {
          credentials: "include",
        });

        if (response.status === 401) {
          setUser(null);
          setScreen("login");
          return;
        }
        if (!response.ok) {
          throw new Error(`Session check failed: ${response.status}`);
        }
        const data = await response.json();
        console.table(data.user);
        setUser(data.user);
        setScreen("conversations");
      } catch (error) {
        console.error("Could not check session:", error);
        // setAuthStatus("error");
      }
    }
    checkSession();
  }, []);

  if (screen === "checking") return <p>Checking session....</p>;

  if (screen === "error") return <p>Could not connect to the server.</p>;

  if (user === null) {
    return screen === "signup" ? (
      <>
        <p>screen not longin loginstatus: {screen}</p>
        <Signup setScreen={setScreen} />
      </>
    ) : (
      <>
        <p>screen it is loginstatus: {screen}</p>
        <Login setUser={setUser} setScreen={setScreen} />
      </>
    );
  }

  if (user !== null) {
    return screen === "conversations" ? (
      <>
        <p>Screen state: {screen}</p>

        <Logout setUser={setUser} setScreen={setScreen} />
        <Conversations user={user} setUser={setUser} setScreen={setScreen} />
      </>
    ) : (
      <>
        <p>App view status: {appView}</p>

        <p>Auth status: {authStatus}</p>

        <Profile />
      </>
    );
  }

  // return (
  //   <>
  //     <p>Auth status: {authStatus}</p>
  //     <Signup setAuthView={setAuthView} setScreen={setScreen} />
  //   </>
  // );
}

export default App;
