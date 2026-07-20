const express=require('express')

const app=express()

const mongoose=require('mongoose')

mongoose.connect('mongodb://127.0.0.1:27017/myname')
.then(()=>console.log("database is connected"))
.catch((e)=>console.log("erroe in databse",e))


let stSchema=new mongoose.Schema({
    name:String,age:Number,city:String
})

let student=mongoose.model("student",stSchema)

app.listen(5000,()=>{
    console.log("server is running");
    
})