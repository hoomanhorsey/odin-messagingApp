function Logout({ setAuthStatus, setAuthView, setUser }) {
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
