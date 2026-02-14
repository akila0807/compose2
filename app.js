const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://admin:password@mongo:27017/compose2db?authSource=admin")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Compose2 App Running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 5000");
});

app.post("/test", async (req, res) => {
  res.json({ message: "Working fine!" });
});

app.post("/users", async (req, res) => {
  const { name, role } = req.body;

  const user = await mongoose.connection.collection("users").insertOne({
    name,
    role
  });

  res.json({ message: "User Added", data: user });
});

