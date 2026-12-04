import mongoose from 'mongoose'

const password=process.argv[2]


    const id_input=process.argv[3]
const name_input=process.argv[4]
const number_input=process.argv[5]


const mongo_uri=`mongodb+srv://testing:${password}@cluster0.dyqrfsi.mongodb.net/`

mongoose.connect(mongo_uri,{'family':4})

const noteSchema=mongoose.Schema({
    "id":Number,
    "name":String,
    "number":Number
})
const Note=new mongoose.model('Note',noteSchema)

if(process.argv.length<=3){
    Note.find({}).then(res=>{
        res.forEach(n=>{
            console.log(n)
        })
    })

}else{
    console.log("len:",process.argv.length)
    const note=new Note({
       "id":id_input,
    "name":name_input,
    "number":number_input
})
note.save().then(result=>{
    console.log("done...")
})


}
