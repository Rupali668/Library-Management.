import { useNavigate } from "react-router-dom";

function FinePayment() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Fine Payment</h2>

      <form>
        <div>
          <label>Membership ID:</label>
          <input type="text" />
        </div>

        <div>
          <label>Book / Movie Code:</label>
          <input type="text" />
        </div>

        <div>
          <label>Fine Amount:</label>
          <input type="number" />
        </div>

        <br />

        <button type="submit">Pay Fine</button>
        <button
          type="button"
          style={{ marginLeft: "10px" }}
          onClick={() => navigate(-1)}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default FinePayment;
