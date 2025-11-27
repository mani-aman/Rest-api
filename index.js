const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");




app.use(express.urlencoded({ extened: true })); //for MIDDLEWARE
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); //VIEW folder
app.use(express.static(path.join(__dirname, "public"))); //PUBLIC folder

let posts =[
{
  id: uuidv4(),
  username:"aman",
  content:"Software developer in microsoft"
},
{
  id:  uuidv4(),
  username:"shikha",
  content:"fail"
},
{
  id:  uuidv4(),
  username:"nikhil",
  content:"lover at one side"
},
{
  id:  uuidv4(),
  username:"vibhu",
  content:"Passionate for  Coding "
},
];




app.get("/posts",(req , res)=>{
  res.render("index.ejs" ,{ posts });
})

app.get("/posts/new", (req, res)=>{
  res.render("new.ejs" );
})

app.post("/posts", (req, res)=>{
  let { username, content }= req.body;
  let id = uuidv4();
  posts.push({id, username, content});
  res.redirect("/posts");
})

app.get("/posts/:id", (req, res)=>{
  let {id} = req.params;
  console.log(id);
  let post = posts.find((p) => id === p.id);
  res.render("show.ejs" ,{post});
})

app.patch("/posts/:id", (req,res)=>{
  let {id} = req.params;
  let newContent = req.body.content;
  let post = posts.find((p) => id === p.id);
  post.content = newContent;
  console.log(post);
  res.redirect("/posts");
})

app.get("/posts/:id/edit", (req, res)=>{
  let {id} = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("edit.ejs", {post});
})

app.delete("/posts/:id",(req,res)=>{
  let {id} = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
})

app.listen(port,()=>{
  console.log(`server is listening on http://localhost:${port}`);
});