const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.set("view engine","ejs");
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));

let todos = [];

app.get("/",function(req,res){
    res.render("index",{tasks:todos});
});

app.post("/add",function(req,res){

    let task = req.body.task;

    if(task!=""){
        todos.push(task);
    }

    res.redirect("/");
});

app.post("/delete",function(req,res){

    let index = req.body.index;

    todos.splice(index,1);

    res.redirect("/");
});

app.listen(3000,function(){
    console.log("Server running at http://localhost:3000");
});