import { useNavigate } from "react-router-dom";

function ReportsMenu() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Reports Menu</h2>

      <p onClick={() => navigate("/master-books")}>Master List of Books</p>
      <p onClick={() => navigate("/master-movies")}>Master List of Movies</p>
      <p onClick={() => navigate("/master-memberships")}>Master List of Memberships</p>
      <p onClick={() => navigate("/active-issues")}>Active Issues</p>
      <p onClick={() => navigate("/overdue-returns")}>Overdue Returns</p>

      <button onClick={() => navigate(-1)}>Home</button>
    </div>
  );
}

export default ReportsMenu;
