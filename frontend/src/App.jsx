import { useEffect, useState } from "react";

import "./App.css";

import Signup from "./components/Signup.jsx";
import Login from "./components/Login.jsx";
import Logout from "./components/Conversations/Logout.jsx";
import Conversations from "./components/Conversations/Conversations.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState("checking");
  // 'checking' |  'login' | 'signup' | 'conversations" |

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
    if (screen === "signup") {
      return <Signup setScreen={setScreen} />;
    }
    return <Login setUser={setUser} setScreen={setScreen} />;
  }
  return (
    <>
      <Logout setUser={setUser} setScreen={setScreen} />
      <Conversations user={user} setScreen={setScreen} />
    </>
  );
}

export default App;
