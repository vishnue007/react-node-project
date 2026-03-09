const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const users = [
  { id: 1, name: "John", phone: "9876543210", email: "john@gmail.com" },
  { id: 2, name: "Mary", phone: "9876543211", email: "mary@gmail.com" },
  { id: 3, name: "David", phone: "9876543212", email: "david@gmail.com" },
  { id: 4, name: "Sara", phone: "9876543213", email: "sara@gmail.com" }
];

app.get("/", (req, res) => {
  res.send("Backend API working");
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});