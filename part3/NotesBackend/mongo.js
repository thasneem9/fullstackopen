import mongoose from 'mongoose'
import 'dotenv/config'

//const mongo_uri=process.env.MONGO_URI

const password=process.argv[2]
if(!password){
    console.log("enter pass!")
}
const mongo_uri=`mongodb+srv://testing:${password}@cluster0.dyqrfsi.mongodb.net/`
mongoose.connect(mongo_uri, {'family':4})




const myschema=new mongoose.Schema({
    "title":String,
    "Content":String,
    "imp":Boolean
})
//format ids
myschema.set('toJSON',{
    transform:(document,returnedObject)=>{
        returnedObject.id=returnedObject._id
        delete returnedObject._id
        delete returnedObject.__v

    }
})
const Note=new mongoose.model("Note",myschema)

const note=new Note({

     "title":"lets see mongoose IDS are working",
    "Content":"abcdefg",
    "imp":false

})
note.save().then(result=>{
    console.log("done.....!");
    mongoose.connection.close()
})