import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function HousePriceForm() {
const navigate = useNavigate();
const location = useLocation();

const existingData = location.state;

const [formData, setFormData] = useState(
  existingData || {
    location: "",
    bhk: "",
    area: "",
    bathrooms: ""
  }
);

  const [response, setResponse] = useState(null);

  const handleChange = (event) => {
console.log("Event is ::::::::",event.target.name);
    const { name, value } = event.target;
    console.log(name);
    console.log(value);
    setFormData((prev)=>({
      ...prev,
      [name]: value,
    }));

  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    console.log("Sending Data:", formData);
        try {
      // Decide whether to CREATE or UPDATE
      const url = formData._id
        ? `http://localhost:5000/api/predict/${formData._id}`
        : "http://localhost:5000/api/predict";

      const method = formData._id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      setResponse(data);

      alert(
        formData._id
          ? "Prediction Updated Successfully!"
          : "Prediction Saved Successfully!"
      );

    } catch (error) {
      console.log(error);
      alert(error.message);
    }

  };

  return (

    <div className="container">

     <form onSubmit={handleSubmit}>

        <div className="grid">

          <div className="input-box">

            <label>LOCATION</label>

            <input
              type="text"
              name="location"
              placeholder="1st A block"
              value={formData.location}
              onChange={handleChange }
            />

          </div>

          <div className="input-box">

            <label>BHK</label>

            <input
              type="number"
              name="bhk"
              placeholder="Enter BHK"
              value={formData.bhk}
              onChange={handleChange }
            />

          </div>

          <div className="input-box">

            <label>AREA (sqft)</label>

            <input
              type="number"
              name="area"
              placeholder="Enter Area"
              value={formData.area}
              onChange={handleChange }
            />

          </div>

          <div className="input-box">

            <label>BATHROOMS</label>

            <input
              type="number"
              name="bathrooms"
              placeholder="Enter Bathrooms"
              value={formData.bathrooms}
              onChange={handleChange }
            />

          </div>

        </div>

        <button type="submit">
          ESTIMATE PRICE
        </button>

      </form>
      {response && (
        <div className="response">

          <h2>Response from Server</h2>

          <h3>
            ₹ {response.data.predictedPrice} Lakhs
          </h3>

          <button
            type="button"
            onClick={() =>
              navigate("/details", {
                state: response.data,
              })
            }
          >
            VIEW
          </button>

        </div>
      )}
    </div>
  );
}
export default HousePriceForm;