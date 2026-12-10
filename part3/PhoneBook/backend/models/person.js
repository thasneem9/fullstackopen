import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()
const MONGO_URI=process.env.MONGO_URI
mongoose.connect(MONGO_URI,{'family':4}).then( res=>{
    console.log("mongoDB connected")
}

).catch(err=>console.log("err connecting to mongoDB:",err))

const personSchema=mongoose.Schema({
    "name":{
        type:String,
        minlength:3
    },
    "number":Number,
})
personSchema.set('toJSON',{
    transform:(document,returnedObject)=>{
        returnedObject.id=returnedObject._id
        delete returnedObject._id
        delete returnedObject.__v

    }
})
export default mongoose.model('person',personSchema)

