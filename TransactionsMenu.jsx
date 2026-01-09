import { useNavigate } from "react-router-dom";

function TransactionsMenu() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Transactions</h2>

      <p onClick={() => navigate("/check-availability")}>Check Book Availability</p>
      <p onClick={() => navigate("/issue-book")}>Issue a Book</p>
      <p onClick={() => navigate("/return-book")}>Return a Book</p>
      <p onClick={() => navigate("/fine-payment")}>Fine Payment</p>

      <button onClick={() => navigate(-1)}>Home</button>
    </div>
  );
}

export default TransactionsMenu;
