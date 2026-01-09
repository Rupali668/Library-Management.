import { useNavigate } from "react-router-dom";

function UpdateBookMovie() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Update Book / Movie</h2>

      <form>
        <div>
          <label>Type:</label>
          <select>
            <option>Book</option>
            <option>Movie</option>
          </select>
        </div>

        <div>
          <label>Code:</label>
          <input type="text" />
        </div>

        <div>
          <label>Title:</label>
          <input type="text" />
        </div>

        <div>
          <label>Author / Director:</label>
          <input type="text" />
        </div>

        <div>
          <label>Category:</label>
          <input type="text" />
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

export default UpdateBookMovie;
