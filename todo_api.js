const express = require('express')
const fs = require('fs');
const app = express()
const port = 3000
const filepath = 'todos.json';

app.get('/', (req, res) => res.send('Hello World!'))

function readData(){
    const data = fs.readFileSync(filepath);
    if(!todos){
        return [];
    }else{
        return JSON.parse(todos);
    }
}

function writeData(){

}

// let todos = [];
app.use(express.json());
app.get('/todo/', (req, res) => res.json(readData()))

app.get('/todo/:id', (req, res) => {
    const id = req.params.id;
    const todos = readData();
    const index = todos.findIndex((todo) => todo.id == id);
    if (index == -1){
        res.json({'massage': 'Todo found' + id});
    }
    res.json(todos[index]);
})

app.post('/todo/', (req, res) => {
    const newTodo = {
        id: Date.now().toString(),
        title: req.body.title,
        isCompleted: false,
    }
    const todos = readData();
    todos.push(newTodo);
    writeData(todos);
    res.status(201).json({'message': 'Todo created', 'todo': newTodo});
})

app.put('/todo/:id', (req, res) => {
    const id = req.params.id;
    const index = todos.findIndex((todo) => todo.id == id);
    if (index == -1){
        res.json({'massage': 'Todo found' + id});
    }
    todos[index] = {
        ...todos[index],
        title: req.body.title,
        isCompleted: req.body.isCompleted,
    }
    res.status(200).json({'message': 'Todo updated', 'todo': todos[index]});
})
app.delete('/todo/:id', (req, res) => {
    const id = req.params.id;
    const index = todos.findIndex((todo) => todo.id == id);
    if (index == -1){
        res.json({'massage': 'Todo found' + id});
    }
    todos = todos.filter((todo) => todo.id != id);
    res.send('deleted todo with id ' + req.params.id);
})

app.listen(port, () => console.log(`Example app listening on port ${port}!`))