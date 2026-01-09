import { useNavigate } from "react-router-dom";
import ProductTable from "../components/ProductTable";

function UserHome() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>User Home Page</h2>

      <div>
        <a href="#" onClick={() => navigate("/reports")}>Reports</a> |{" "}
        <a href="#" onClick={() => navigate("/transactions")}>Transactions</a>
      </div>

      <ProductTable />

      <br />
      <button onClick={() => navigate("/")}>Log Out</button>
    </div>
  );
}

export default UserHome;
