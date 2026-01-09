import { useNavigate } from "react-router-dom";
import ProductTable from "../components/ProductTable";

function AdminHome() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Admin Home Page</h2>

      <div>
        <a href="#">Maintenance</a> |{" "}
        <a href="#" onClick={() => navigate("/reports")}>Reports</a> |{" "}
        <a href="#" onClick={() => navigate("/transactions")}>Transactions</a>
      </div>

      <ProductTable />

      <br />
      <button onClick={() => navigate("/")}>Log Out</button>
    </div>
  );
}

export default AdminHome;
