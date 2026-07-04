import express from 'express'
const router=express.Router()

import Url from "../models/url.js"
import protect from "../midwr/authmw.js"

import client from "../redis.js"

import {nanoid} from 'nanoid'

router.post("/",protect,async (req,res)=>{
    const longUrl=req.body.longUrl
    const shortcode=nanoid(6)

    const url=new Url({
        longUrl,
        shortcode,
        owner:req.userId
    })

    await url.save();

    res.json({
        
        shortUrl:`http://localhost:5000/${shortcode}`
    })
})

router.get("/:shortcode",async(req,res)=>{

    const shortcode=req.params.shortcode

    //1st redis
    const cacheduri=await client.get(shortcode) //shortcode is key,cacheduri is value
    if(cacheduri){
        console.log("redis hit")
        return res.redirect(cacheduri)
    }

    //else mongoDB 

    const uri=await Url.findOne({
        shortcode
    })

    if(!uri){
        return res.status(404).json({
            message:"not found"
        })
    }

    await client.set(shortcode,uri.longUrl,"EX",7200)//ex-expiry

    uri.clicks++;//1 
    await uri.save()//2

    // instaed of line 1 and 2 ->
    //await client.incr(`clicks:${shortcode})
    //this is count stored in redis but with a catch that MONGODB WONT UPDATE CLICKS count now
    
    res.redirect(uri.longUrl)

    

    
})
router.delete('/:id',protect,async(req,res)=>{
    const urlnow=await Url.findById(req.params.id)

    if(!urlnow){
        return res.status(404).json({message:"url not found"})
    }
    if(req.userId!== urlnow.owner.toString()){
        //req.userId is string but later is mongodb objectid
        return res.status(403).json({message:"forbidden"})
    }
    await urlnow.deleteOne();
    res.json({
        message:"deleted"
    })
})
export default router