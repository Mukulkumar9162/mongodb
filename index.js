const express=require('express')

const app=express()



const mongoose=require('mongoose')

app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/myname')
.then(()=>console.log("database is connected"))
.catch((e)=>console.log("erroe in databse",e))


let stSchema=new mongoose.Schema({
    name:String,age:Number,city:String
})

let student=mongoose.model("student",stSchema)


// async function insert() {
//    let  d=await student.create({
//         name:"code",
//         age:12,
//         city:"bhopal"

//     })

//     console.log("inserted");
    
    
// }
// insert()

   app.post('/student',async(req ,res)=>{
    let d=await student.create(req.body)
    res.json({message:"sucess" , d:d})
   })

app.listen(5000,()=>{
    console.log("server is running");
    
})


