const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const pipelineRoutes = require("./routes/pipelineRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/blockchainDevOps")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/api/pipeline", pipelineRoutes);

app.get("/", (req, res) => {
  res.send("Blockchain DevOps Backend Running...");
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});