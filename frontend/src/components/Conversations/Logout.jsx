function Logout({ setAuthStatus, setAuthView, setUser, setScreen }) {
  const submitLogout = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        console.log("user set as null");
        setUser(null);
        setScreen("login");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  return (
    <>
      <div>
        <button type="button" onClick={submitLogout}>
          Log out
        </button>
      </div>
    </>
  );
}
export default Logout;
