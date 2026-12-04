// SignUp Component

function Signup() {
  const submitSignUp = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const username = formData.get("username");
    const displayName = formData.get("displayName");
    const password = formData.get("password");
    const passwordCheck = formData.get("passwordCheck");

    console.log(email, username, displayName, password, passwordCheck);

    const response = await fetch("http://localhost:3000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        username: username,
        displayName: displayName,
        password: password,
      }),
    });

    console.log("submitSignup");
  };

  return (
    <>
      <h2>"Welcome to the Signup component"</h2>

      <form onSubmit={submitSignUp}>
        <div className="div">
          {" "}
          <input
            id="email"
            name="email"
            type="email"
            placeholder="email"
          ></input>
          <div className="div">
            {" "}
            <input id="username" name="username" placeholder="username"></input>
          </div>
        </div>
        <div className="div">
          {" "}
          <input
            id="displayName"
            name="displayName"
            type="text"
            placeholder="displayName"
          ></input>
        </div>

        <div className="div">
          {" "}
          <input
            id="password"
            name="password"
            type="password"
            placeholder="password"
          ></input>
        </div>

        <div className="div">
          {" "}
          <input
            id="passwordCheck"
            name="passwordCheck"
            type="password"
            placeholder="passwordCheck"
          ></input>
        </div>

        <div className="div">
          {" "}
          <button type="submit">Sign up</button>
        </div>
      </form>
    </>
  );
}
export default Signup;
