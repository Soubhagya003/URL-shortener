import mongoose from 'mongoose'

const urlschema=new mongoose.Schema(
    {
        longUrl:String,
        shortcode:String,
        clicks:{
            type:Number,
            default:0

        },
        owner:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"

        }
    }
)


const Url=mongoose.model("Url",urlschema);

export default Url

