// SignUp Component
import { useState } from "react";

function Signup({ setScreen }) {
  const submitSignUp = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const displayName = formData.get("displayName");
    const password = formData.get("password");
    const passwordCheck = formData.get("passwordCheck");

    // 1. Check passwords match before calling the server
    if (password !== passwordCheck) {
      alert("Passwords do not match!");
      return;
    }

    console.log(email, displayName, password, passwordCheck);

    try {
      const response = await fetch("http://localhost:3000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          displayName: displayName,
          password: password,
        }),
      });

      if (response.ok) {
        setScreen("login");
      } else {
        const errorData = await response.json();
        console.error("signup failed: ", errorData.message);
      }
    } catch (error) {
      console.error("Network error during signup:", error);
    }
    console.log("submitSignup");
  };

  return (
    <div className="fade-in">
      <p>Todo - put in a back button</p>
      <h2>"Welcome to the Signup component"</h2>

      <form onSubmit={submitSignUp}>
        <div className="div">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="email"
          ></input>
        </div>
        <div className="div">
          <input
            id="displayName"
            name="displayName"
            type="text"
            placeholder="displayName"
          ></input>
        </div>

        <div className="div">
          <input
            id="password"
            name="password"
            type="password"
            placeholder="password"
          ></input>
        </div>

        <div className="div">
          <input
            id="passwordCheck"
            name="passwordCheck"
            type="password"
            placeholder="passwordCheck"
          ></input>
        </div>

        <div className="div">
          <button type="submit">Sign up</button>
        </div>
      </form>
    </div>
  );
}
export default Signup;
