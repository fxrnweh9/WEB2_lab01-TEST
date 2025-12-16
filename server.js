const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/calculate-bmi", (req, res) => {
  const { weight, height } = req.body;

  if (weight <= 0 || height <= 0) {
    return res.send("Invalid input");
  }

  const bmi = (weight / (height * height)).toFixed(2);
  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "blue";
  } else if (bmi < 24.9) {
    category = "Normal";
    color = "green";
  } else if (bmi < 29.9) {
    category = "Overweight";
    color = "orange";
  } else {
    category = "Obese";
    color = "red";
  }

  res.send(`
    <h2 style="color:${color}">
      BMI: ${bmi} — ${category}
    </h2>
    <a href="/">Back</a>
  `);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
