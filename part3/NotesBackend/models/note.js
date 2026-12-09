
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()
const MONGO_URI=process.env.MONGO_URI


mongoose.connect(MONGO_URI, {'family':4})
.then(result=>console.log("connected to MongoDB!")
).catch(err=>console.log("error connecting to mongoDB: ",err));

const mySchema=mongoose.Schema({
     "title":String,
    "content":{
        type:String,
        minLength:5,
        required:true
    },
    "imp":Boolean
})
mySchema.set('toJSON',{
    transform:(document,returnedObject)=>{
        returnedObject.id=returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})

export default mongoose.model('Note',mySchema)