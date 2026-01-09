import { useNavigate } from "react-router-dom";

function Transactions() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Transactions</h2>

      <div style={{ marginBottom: "15px" }}>
        <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    navigate(-1);
  }}
>
  Home
</a>
      </div>

      <div>
        <p><a href="#">Is book available?</a></p>
        <p><a href="#">Issue book?</a></p>
        <p><a href="#">Return book?</a></p>
        <p><a href="#">Pay Fine?</a></p>
      </div>

      <br />
      <button onClick={() => navigate("/")}>Log Out</button>
    </div>
  );
}

export default Transactions;
