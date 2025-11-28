const express = require('express');

const postRoutes = express.Router();

let posts = [
    {
        id:1,
        title:"First Post",
        content:"This is the content of the first post"
    }
]

postRoutes.get("/",(req,res)=>{
    res.status(200).send(posts);
})

postRoutes.post("/",(req,res)=>{
    const {id,title,content} = req.body;

    posts.push(
        {
            id,title,content
        }
    )
    res.status(201).send({message:"Post created successfully"});
})

module.exports = postRoutes;