const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/users", (req, res) => {
  const users = JSON.parse(
    fs.readFileSync("./data/users.json", "utf8")
  );

  console.log(users);
  
  res.json(users);
});

app.post("/api/users", (req, res) => {
  const users = JSON.parse(
    fs.readFileSync("./data/users.json", "utf8")
  );

  const newUser = {
    id: Date.now(),
    ...req.body,
  };

  users.push(newUser);

  fs.writeFileSync(
    "./data/users.json",
    JSON.stringify(users, null, 2)
  );

  res.status(201).json(newUser);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});