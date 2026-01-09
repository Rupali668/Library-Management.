import { useNavigate } from "react-router-dom";

function UserLogin() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/categories"); // ✅ Diagram requirement
  };

  return (
    <div align="center">
      <h2>User Login</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label>User ID:</label>
          <input type="text" defaultValue="user" />
        </div>

        <div>
          <label>Password:</label>
          <input type="password" defaultValue="user" />
        </div>

        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default UserLogin;
