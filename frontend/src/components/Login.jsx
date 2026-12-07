// Login component

function Login() {
  const loginUser = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    const response = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    console.log("Response status:", response.status);
    console.log("Response body:", await response.text());
  };

  return (
    <>
      <h2>"Welcome to the Login component"</h2>

      <form onSubmit={loginUser}>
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
            id="password"
            name="password"
            type="password"
            placeholder="password"
          ></input>
        </div>

        <div className="div">
          <button type="submit">Login</button>
        </div>
      </form>
    </>
  );
}
export default Login;
