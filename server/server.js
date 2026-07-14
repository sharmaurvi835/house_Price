const express = require("express");
const cors = require("cors"); //read
const Prediction =require("./models/prediction");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = 5000;
// console.log(process.env.MONGO_URL);
console.log("Mongo URL:", process.env.MONGO_URI);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("❌ MongoDB Connection Failed");
    console.dir(error, { depth: null });
  });
// ================= Middleware =================
app.use(cors());
app.use(express.json());

// ================= Home Route =================
app.get("/", (req, res) => {
    res.send("Welcome to House Price Prediction Backend");
    
});

// ================= Predict Price API =================
app.post("/api/predict", async (req, res) => {
    try {
    const { location, bhk, area, bathrooms } = req.body;

    const predictedPrice =  (Math.random() * 99 + 1).toFixed(2);

    const prediction = await Prediction.create({
      location,
      bhk,
      area,
      bathrooms,
      predictedPrice,
    });

    res.json({
      success: true,
      message: "Prediction Saved Successfully",
      data: prediction,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,       });

    }

});
// =======================================================
// READ ONE
// =======================================================

app.get("/api/predict/:id", async (req, res) => {
  try {
    const prediction = await Prediction.findById(req.params.id);

    res.json(prediction);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
// =======================================================
// UPDATE
// =======================================================

app.put("/api/predict/:id", async (req, res) => {
  try {
    const updatedPrediction = await Prediction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Prediction Updated Successfully",
      data: updatedPrediction,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
// =======================================================
// DELETE
// =======================================================

app.delete("/api/predict/:id", async (req, res) => {
  try {
    await Prediction.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Prediction Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
// ================= Start Server =================
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});