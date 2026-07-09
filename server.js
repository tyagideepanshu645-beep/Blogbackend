// const express = require('express');
// const app = express()
// app.get('/student', (req,res) => {
//     // to show the response with  status code
//     res.status(200).send('it is the student api')
// })

// app.get('/faculty', (req,res) => {
//     // to show the response with  status code
//     res.status(200).send('it is the faculty api')
// })

// app.get('/admin', (req,res) => {
//     // to show the response with  status code
//     res.status(200).send('it is the admin api')
// })
// app.listen(3000,() => {
//     console.log('application running on port 3000')
// })
// const express= require('express');
// const mongoose= require('mongoose');
// const app=express();
// app.use(express.json())
// to establish the mongodb connection with express
// mongoose.connect("mongodb://tyagideepanshu645_db_user:0pemNxZxYnV4fx4B@ac-ljboufy-shard-00-00.xbsx8gv.mongodb.net:27017,ac-ljboufy-shard-00-01.xbsx8gv.mongodb.net:27017,ac-ljboufy-shard-00-02.xbsx8gv.mongodb.net:27017/?ssl=true&replicaSet=atlas-lzehwq-shard-0&authSource=admin&appName=Cluster0/blogdb")

import express from "express";
import mongoose, { Mongoose } from "mongoose";
import dotenv from "dotenv";

// to load dotenv configuration
dotenv.config()
const app=express()
app.use(express.json())

app.get('/home',(req,res)=>{
    res.status(200).send('it is the home api')
})
// to establish  the mongodb connection with  express
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log(" mongo database connected")
})
.catch(
    err =>console.error("error is ",err.message)
)
// create blogs schema with tittle and description
const userSchema = new mongoose.Schema({
    name:{type:String,required:true},
    psswd:{type:String,required:true},
    emailId:{type:String,required:true}
})
const User = mongoose.model("user",userSchema);
// create insert Blog API
app.post('/user',async (req,res)=>{
    // to handle the error using try-catch
    try {
        const user = await User.create(req.body)
        res.status(201).json(user)

    } catch (error) {
        res.status(400).json({error:error.message})
    }

})
// Read the blogs from mongoDB
app.get('/user',async (req,res)=> {
    try {
        const users= await User.find();
        res.status(200).json(users);
    } catch (error) {
        console.log(error);
    }
}) 

// Delete the blogs by ID
app.delete('/user/:id',async (req,res)=>{
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        res.status(200).json(user)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

// Update blog by ID
app.put('/user/:id',async (req,res)=>{
    try {
        const user = await User.findByIdAndUpdate(
          req.params.id,
          req.body,
          {new :true} 
        );
        res.status(201).json(user)
    } catch (error) {
        console.log(error)
    }
})


app.listen(process.env.PORT,()=>{
    console.log("server is running on",process.env.PORT)
})



