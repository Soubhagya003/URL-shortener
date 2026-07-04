import express from 'express'

import user from "../models/user.js"

import bcrypt from "bcryptjs"

import jwt from "jsonwebtoken"

const authrouter=express.Router()

import protect from '../midwr/authmw.js'


authrouter.post('/register',async(req,res)=>{

     const email=req.body.email;
     const password=req.body.password;

     const existinguser= await user.findOne({
        email
     })

     if(existinguser){
        return res.status(400).json({
            message:"user aldreay exist"
        })
     }

     const haspass=await bcrypt.hash(password,10);

     const newuser=new user({
        email,
        password:haspass
     })

     await newuser.save()

     res.status(201).json({
        message:"user registetred"
     })


})

authrouter.post("/login",async (req,res)=>{

    const email=req.body.email;
     const password=req.body.password;

     const  existinguser=await user.findOne({
        email
     })

     if(!existinguser){
        res.json({
            message:"you dont have account"
        })
     }

     const ismatch= await bcrypt.compare(password, existinguser.password)

     if(!ismatch){
        res.status(400).json({
            message:"wrong password"
        })

     }

     const token=jwt.sign(
        {id:existinguser._id},
        process.env.JWT_SECRET,
        {expiresIn:"7d"}
     )

     res.json({token})



})
authrouter.get('/profile',protect,async(req,res)=>{

   
   const ifuser=await user.findById(req.userId).select("-password")
   if(!ifuser){
      return res.status(404).json({message:"user not found"})
      
   }
   res.json(ifuser)
})// protect is middleware


export default authrouter