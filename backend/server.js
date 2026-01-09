const express = require("express");
const fs = require("fs");
const cors = require('cors')

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors())

//read todo
app.get("/todos", (req, res) => {
  const data = fs.readFileSync("data.json", "utf-8");
  res.json(JSON.parse(data));
});

//write todo
app.post("/todos", (req, res) => {
  const data = JSON.parse(fs.readFileSync("data.json", "utf-8"));
  const newToDo = {
    id: Date.now(),
    text: req.body.text,
  };
  data.push(newToDo);
  fs.writeFileSync("data.json", JSON.stringify(data));
  res.json(newToDo);
});

//delete todo
app.delete("/todos/:id", (req, res) => {
  console.log(req.params);
  
  let data = JSON.parse(fs.readFileSync("data.json", "utf-8"));
  data = data.filter((todos) => todos.id !== Number(req.params.id));
  fs.writeFileSync("data.json", JSON.stringify(data));
  res.json({ message: "Todo Deleted successfully!" });
});

app.listen(PORT, () => {
  console.log(`app running on port http://localhost:${PORT}`);
});
