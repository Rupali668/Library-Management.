import { useNavigate } from "react-router-dom";

function CheckAvailability() {
  const navigate = useNavigate();

  return (
    <div align="center">
      <h2>Check Book Availability</h2>

      <p>UI / Form will come here</p>

      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default CheckAvailability;
