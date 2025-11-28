const express = require('express');

const app = express();

app.use(express.json());

const postRoutes = require("./src/routes/posts.routes.js")

app.get("/",(req,res)=>{
    res.status(200).send({message:"This is post backend"});
})

app.use("/posts",postRoutes);


app.listen(200,()=>{
    console.log("Post backend is running on port 200");
})