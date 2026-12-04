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
    "id":Number,
    "title":String,
    "Content":String,
    "imp":Boolean
})
const Note=new mongoose.model("Note",myschema)

const note=new Note({
    "id":4,
     "title":"lets see mongoose working",
    "Content":"abcdefg",
    "imp":false

})
note.save().then(result=>{
    console.log("done.....!");
    mongoose.connection.close()
})