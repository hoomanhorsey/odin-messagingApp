// Login component

function Login({ setUser, setAuthView, setAuthStatus, setAppView }) {
  const loginUser = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // Required so the browser saves the connect.sid cookie
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setAuthStatus("loggedIn");
        setAppView("conversations");
      } else {
        // Stock Passport sends plain text on failure, so don't parse the body
        console.warn("Login failed with status", response.status);
        alert("Invalid email or password");

        // Previous version commented out below. It expected json from the server, but passport only provides plain text and so creates an error.
        // const errorData = await response.json();
        // console.error("Login failed: ", errorData.message || response.status);
        // alert("Invalid email or password");
      }
    } catch (error) {
      console.error("Network error during login: ", error);
    }
  };

  return (
    <div className="fade-in">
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

      <div className="div">
        <p>Don't have an account?</p>
        <button type="button" onClick={() => setAuthView("signup")}>
          Sign Up
        </button>
      </div>
    </div>
  );
}
export default Login;
