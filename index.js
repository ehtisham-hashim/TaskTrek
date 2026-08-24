const express = require("express");
const app = express();

todos = [{}];

app.get("/", (req, res) => {
  res.send("This is TaskTrek main route");
  // for res.send(), you don't need to res.end()
});
app.get("/todos", (req, res) => {
  res.write("This todos route");
  res.end();
});

app.listen(3000, () => {
  console.log("App running on port 3000....");
});
