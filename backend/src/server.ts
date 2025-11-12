const express=require("express");
const cors=require("cors");
const fs=require("fs");
const path=require("path");

const app=express();
const PORT=4000;

app.use(cors());
app.use(express.json());

const DATA_FILE=path.join(__dirname,"todos.json");


//helper function to read and write todos
function readTodos(){
    if(!fs.existsSync(DATA_FILE)) return;
    const data= fs.readFileSync(DATA_FILE,"utf-8");
    return JSON.parse(data);
}
function writeTodos(todos:any){
    fs.writeFileSync(DATA_FILE,JSON.stringify(todos,null,2));
}

//Routes
app.get("/api/todos",(req:any,res:any)=>{
    const todos=readTodos();
    res.json(todos);
})

app.post("/api/todos",(req:any,res:any)=>{
    const todos=readTodos();
    const newTodo={id:Date.now.toString,...req.body};
    todos.push(newTodo);
    writeTodos(todos);
    res.status(201).json(newTodo);
});

app.patch("/api/todos/:id",(req:any,res:any)=>{
    const todos=readTodos();
    const updated=todos.map((t:any)=>
        t.id===req.params.id?{...t,...req.body}:t
    );
    writeTodos(updated);
    res.json(updated.find((t:any)=>t.id===req.params.id));
});

app.delete("/api/todos/:id",(req:any,res:any)=>{
    const todos= readTodos();
    const filtered= todos.filter((t:any)=>t.id!==req.params.id);
    writeTodos(filtered);
    res.status(204).send();
})

app.listen(PORT, ()=>console.log(`server started at ${PORT} `))
