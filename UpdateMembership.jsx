import { useNavigate } from "react-router-dom";

function UpdateMembership() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Update Membership</h2>

      <form>
        <div>
          <label>Membership ID:</label>
          <input type="text" />
        </div>

        <div>
          <label>Membership Type:</label>
          <input type="text" />
        </div>

        <div>
          <label>Status:</label>
          <select>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <br />

        <button type="submit">Update</button>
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

export default UpdateMembership;
