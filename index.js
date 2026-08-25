const express = require("express");
require("dotenv").config(); //I don't why we import dotenv like this
//I was putting dotenv into a variable, later AI fixed it. Haha...

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const todos = [
  { id: 1, name: "Task 1", status: "doing" },
  { id: 2, name: "Task 2", status: "doing" },
  { id: 3, name: "Task 3", status: "done" },
];

app.get("/", (req, res) => {
  res.send("This is TaskTrek main route");
  // for res.send(), you don't need to res.end()
});
/* Old work
app.get("/todos", (req, res) => {
  // Send todos as JSON. Don't write/finish then send again — headers already sent.
  res.json(todos);
});
*/
app.get("/todos/:id/:todo", (req, res) => {
  // These are route parameters, and they are must.
  // To access rout parameter data you use
  // res.send(req.params);
  /* for this url: http://localhost:3000/todos/1/done
     I am getting this result
     {"id":"1","todo":"done"}
  */
  // They are Query parameters too, which additional and optional
  // To access them we use (but keep in mind you can send only one item, so you have comment out above response other you will get an error.)
  res.send(req.query);
  /* for this url: http://localhost:3000/todos/1/done?sort=asc
    I am getting this result
    {"sort":"asc"}
  */
});
// POST request time
//Now we want to create a new data(task) in our todo array
//Also i have added express.json() for to be used,

app.post("/todos", (req, res) => {
  const todo = req.body;
  const newTodo = {
    id: todos[todos.length - 1].id + 1,
    name: todo.name,
    status: todo.status,
  };
  todos.push(newTodo);
  res.send(newTodo);
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}....`);
});
