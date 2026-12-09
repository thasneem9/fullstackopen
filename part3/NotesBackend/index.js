
import express from 'express'
import dotenv from 'dotenv'

import Note from './models/note.js'

const app=express()

app.use(express.json())
dotenv.config()

const port=process.env.PORT
const notes=[]//for remaining yet to be-frcatored code
app.get('/',(request,response)=>{
     response.send('<p>main page</p>')
  
})

app.get('/api/notes',(request,response)=>{ 
    Note.find({}).then(res=>{
        console.log("result:",res)
        response.json(res)
    })
})

app.post('/api/notes',(request,response,next)=>{
    const newNote=request.body
    console.log("newNote:",newNote)

    const note=new Note({
    "title":newNote.title,
    "content":newNote.content,
    "imp":newNote.imp
    })
   note.save().then(result=>{
    response.json(result)
   }).catch(err=>next(err))

        
    

})
app.get('/api/notes/:idx',(request,response)=>{
   const id=request.params.idx
   //const note=notes.find(n=>n.id==id)
   Note.findById(id)
   .then(result=>{
    response.send(result)
   })

})
//deleting NOT YET UPDATED!! TO DELETE FROMM ONGODB
app.delete('/api/notes/:id',(request,response)=>{
    const id=request.params.id
    const filteredNotes=notes.filter(n=>n.id!=id)

    response.send(filteredNotes)
})

const errorHandler=(error,request,response,next)=>{
    if(error.name==='CastError'){
        return response.status(400).json({'error':"malformatted id"})
    }else if(error.name==='ValidationError'){
        return response.status(400).json(error.message)//the valid error is automaticaly understandable for users
    }
    next(error)
}
app.use(errorHandler)
app.listen(port,()=>{
      console.log(`Server running on ${port}`)
})