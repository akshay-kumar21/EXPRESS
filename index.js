const express = require('express');
const app = express();
const uuid = require('uuid');
const cors = require('cors');

//Midlleware
app.use(express.json());
app.use(cors());

const todos = [
    {
        id: "1",
        desc: "write React code",
        completed: false,
    },
    {
        id: "2",
        desc: "write Express code",
        completed: true,
    },
];

app.get('/', (req, res, next) => {
    res.send("<h1>aaja express sever banate hain<h1>");

});

app.get('/todos', (req, res) => {
    // console.log(todos);
    res.json(todos);
});


app.get('/todos/:id', (req, res) => {
    // console.log(req.params.id);
    let todo = todos.find((todo) => todo.id === req.params.id);
    if (todo) {
        res.json(todo);
    } else {
        res.status(404).json({ error: "Id not found" })
    }

});

app.post("/todos", (req, res) => {

    let { desc } = req.body;

    if (!desc) {
        return res.status(400).json({ error: "description is required" });
    }

    else if (typeof desc !== "string") {
        //operate only in strings becuase HTTP 
        return res.status(400).json({ error: "Invalid desc, give me string" });
    }


    const newTodo = {
        id: uuid.v4(),
        desc,
        completed: false
    }

    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.put("/todos/:id", (req, res) => {
    let todo = todos.find(todo => todo.id === req.params.id);
   
    if (!todo) {
        return res.status(404).json({ error: " todo not found" });
    }

    const { desc, completed } = req.body;
    
    if (desc !== undefined) {
        todo.desc = desc;
    }

    if (completed !== undefined) {
        todo.completed = completed;
    }

    res.json(todo);

});


app.delete("/todos/:id", (req, res) => {

    let index = todos.findIndex(todo => todo.id == req.params.id);
    if (index === -1) {
        return res.status(404).json({ error: "Todo not found" });
    }
    const deletedTodo = todos.splice(index, 1)[0];
    res.json(deletedTodo);
});


app.listen(3000, () => {
    console.log("App is listening on Port:", 3000);
});

