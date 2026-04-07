const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let todos = [];

// Add Task
app.post("/add", (req, res) => {
    const task = req.body.task;
    if (task) {
        todos.push(task);
    }
    res.redirect("/");
});

// Delete Task
app.post("/delete", (req, res) => {
    const index = req.body.index;
    todos.splice(index, 1);
    res.redirect("/");
});

// Send Updated List to Frontend
app.get("/todos", (req, res) => {
    res.json(todos);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});