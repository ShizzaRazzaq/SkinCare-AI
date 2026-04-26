const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Serve uploaded images

// Routes
const skinRoutes = require("./Routes/SkinRoutes");
app.use("/api", skinRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
