import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

import mongoose from 'mongoose'

const app=express()

app.use(express.json())

app.get('/',(req,res)=>{
    res.send("server running")
})

mongoose
 .connect(process.env.MONGO_URI)
 .then(()=>console.log("mongodb connected"))
 .catch(err=>console.log(err));

 import router from "./routes/urlroutes.js"

 app.use("/api/url",router)


 import authrouter from "./routes/authroutes.js"

 app.use("/api/auth",authrouter)

app.listen(5000,()=>{
    console.log("running on port 5000")
})


export default app