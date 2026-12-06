
import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

const app=express()

app.use(express.json())
dotenv.config()

const port=process.env.PORT
const mongo_uri=process.env.MONGO_URI
//------------------------------------------------------
const noteSchema=mongoose.Schema({ //id no need, gona format _id during stringify
  
    "title":String,
    "content":String,
    "imp":Boolean
})
    noteSchema.set('toJSON',{ //to add ids formated as gloally unique strings
        transform:(document, returnedObject)=>{
           returnedObject.id=returnedObject._id.toString();
           delete returnedObject._id;
           delete returnedObject.__v;

        }
    })

const Note=mongoose.model('Note',noteSchema);
//------------------------------------------start comn--
const notes=[] //to avoid errors in un-refractored prev code
mongoose.connect(mongo_uri,{'family':4})


app.get('/',(request,response)=>{
     response.send('<p>main page</p>')
  
})

app.get('/api/notes',(request,response)=>{ //response.send(notes)

    Note.find({}).then(res=>{
        console.log("result:",res)
        response.json(res)
    })
})
app.get('/api/notes/:idx',(request,response)=>{
   const id=request.params.idx
   const note=notes.find(n=>n.id==id)
   response.send(`<p>note: ${note?.content}</p>`)
})

app.post('/api/notes',(request,response)=>{
    const newNote=request.body
    console.log("newNote:",newNote)
    //creating new ID manually (not recommended but for fun)
    //find max id and then add 1
    const idList=notes.map(n=>n.id)
    console.log("idList",idList)
    const maxId=Math.max(...idList)
    console.log("maxId:",maxId)

    newNote.id=maxId+1

    const updatedNotes=[...notes,newNote]



    //making sure body is not empty/udef/null
    if(!newNote.content){
        response.status(400).json({'error':'content missing'})
    }else{
         response.send(updatedNotes)
    }

})
app.delete('/api/notes/:id',(request,response)=>{
    const id=request.params.id
    const filteredNotes=notes.filter(n=>n.id!=id)

    response.send(filteredNotes)
})


app.listen(port,()=>{
      console.log(`Server running on ${port}`)
})