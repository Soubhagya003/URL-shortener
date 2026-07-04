import jwt from "jsonwebtoken"

const protect=async(req,res,next)=>{


    // clieent will send -> Authorization:Bearer eyhuj....

    const authHeader=req.headers.authorization;
    
    if(!authHeader){
        return res.status(401).json({
            message:"no token"
        })
    }

    try{

    //else get token

    const token=authHeader.split(" ")[1];

    //verify token

    const decoded=jwt.verify(token,process.env.JWT_SECRET)
    //decode becomes { "id": "123"}

    req.userId=decoded.id;
    //middleware stores it for subsequent query for all/any other routes

    next();
    }
    catch(error){
        return res.status(401).json({
            message:"invalid token"
        })
    }




}


export default protect