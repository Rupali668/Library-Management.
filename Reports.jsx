import { useNavigate } from "react-router-dom";

function Reports() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Available Reports</h2>

      {/* HOME LINK */}
      <div style={{ marginBottom: "15px" }}>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            navigate(-1); // 👈 GOES BACK TO ADMIN HOME OR USER HOME
          }}
        >
          Home
        </a>
      </div>

      <div>
        <p>Master List of Books</p>
        <p>Master List of Movies</p>
        <p>Master List of Memberships</p>
        <p>Active Issues</p>
        <p>Overdue Returns</p>
        <p>Pending Issue Requests</p>
      </div>

      <br />
      <button onClick={() => navigate("/")}>Log Out</button>
    </div>
  );
}

export default Reports;
