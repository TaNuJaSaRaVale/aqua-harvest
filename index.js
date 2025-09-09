const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Dummy district data (later connect DB/microservice)
const districtData = {
  Pune: { rainfall: 700, soil: "black", groundwater: 10, runoffCoeff: 0.7 },
  Mumbai: { rainfall: 2200, soil: "alluvial", groundwater: 5, runoffCoeff: 0.8 }
};

app.post("/submit-data", (req, res) => {
  const { name, district, roofArea, roofMaterial } = req.body;

  const dData = districtData[district] || { rainfall: 0, soil: "unknown", groundwater: 0, runoffCoeff: 0 };
  const potentialWater = (dData.rainfall * roofArea * dData.runoffCoeff) / 1000;

  res.json({
    user: name,
    district,
    soilType: dData.soil,
    groundwaterDepth: dData.groundwater,
    roofMaterial,
    calculatedPotential: `${potentialWater.toFixed(2)} KL/year`,
    recommendation: potentialWater > 50 ? "Recharge Pit Recommended" : "Storage Tank Recommended"
  });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));