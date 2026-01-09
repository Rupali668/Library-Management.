import { useNavigate } from "react-router-dom";

function IssueBook() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Issue Book</h2>

      <form>
        <div>
          <label>Membership ID:</label>
          <input type="text" />
        </div>

        <div>
          <label>Book Code:</label>
          <input type="text" />
        </div>

        <div>
          <label>Issue Date:</label>
          <input type="date" />
        </div>

        <br />

        <button type="submit">Issue</button>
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

export default IssueBook;
