const express = require("express");
const app = express();

const todos = [
  { id: 1, name: "Task 1", status: "doing" },
  { id: 2, name: "Task 2", status: "doing" },
  { id: 3, name: "Task 3", status: "done" },
];

app.get("/", (req, res) => {
  res.send("This is TaskTrek main route");
  // for res.send(), you don't need to res.end()
});
app.get("/todos", (req, res) => {
  res.send(todos);
});

app.listen(3000, () => {
  console.log("App running on port 3000....");
});
