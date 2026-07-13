import { useLocation, useNavigate } from "react-router-dom";

function Details() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="container">
        <h2>No Data Available</h2>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  // ================= DELETE =================

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this prediction?"
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/predict/${state._id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      alert("Prediction Deleted Successfully!");

      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  };

  // ================= MODIFY =================

  const handleModify = () => {
    navigate("/", {
      state: state,
    });
  };

  return (
    <div className="container">

      <h1>House Details</h1>

      <div className="response">

        <p>
          <strong>Location:</strong> {state.location}
        </p>

        <p>
          <strong>BHK:</strong> {state.bhk}
        </p>

        <p>
          <strong>Area:</strong> {state.area} sqft
        </p>

        <p>
          <strong>Bathrooms:</strong> {state.bathrooms}
        </p>

        <p>
          <strong>Predicted Price:</strong> ₹
          {state.predictedPrice} Lakhs
        </p>

      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
          justifyContent: "center",
          marginTop: "25px",
        }}
      >
        <button onClick={handleModify}>
          Modify
        </button>

        <button onClick={handleDelete}>
          Delete
        </button>

        <button onClick={() => navigate("/")}>
          Back
        </button>
      </div>

    </div>
  );
}

export default Details;