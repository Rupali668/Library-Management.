import { useNavigate } from "react-router-dom";

function CategoryBooks() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Category of Books</h2>

      <ul style={{ listStyle: "none" }}>
        <li>Science</li>
        <li>Economics</li>
        <li>Fiction</li>
        <li>Children</li>
        <li>Personal Development</li>
      </ul>

      <br />

      <button onClick={() => navigate("/reports")}>Reports</button>
      <button onClick={() => navigate("/transactions")} style={{ marginLeft: "10px" }}>
        Transactions
      </button>
    </div>
  );
}

export default CategoryBooks;
