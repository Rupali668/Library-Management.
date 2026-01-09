import { useNavigate } from "react-router-dom";

function AddMembership() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Add Membership</h2>

      <form>
        <div>
          <label>Membership ID:</label>
          <input type="text" />
        </div>

        <div>
          <label>Member Name:</label>
          <input type="text" />
        </div>

        <div>
          <label>Membership Type:</label>
          <select>
            <option>Student</option>
            <option>Faculty</option>
            <option>External</option>
          </select>
        </div>

        <div>
          <label>Validity (Months):</label>
          <input type="number" />
        </div>

        <br />

        <button type="submit">Add Membership</button>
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

export default AddMembership;
