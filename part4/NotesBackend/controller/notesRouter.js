import express from 'express'
import Note from '../models/note.js'
import logger from '../utils/logger.js'
const notesRouter=express.Router()
const notes=[]


notesRouter.get('/',(request,response)=>{ 
    Note.find({}).then(res=>{
        logger.info("getNotes:",res)
        response.json(res)
    })
})
notesRouter.get('/:idx',(request,response)=>{
   const id=request.params.idx
   //const note=notes.find(n=>n.id==id)
   Note.findById(id)
   .then(result=>{
    response.send(result)
   })

})

notesRouter.post('/',(request,response,next)=>{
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

notesRouter.delete('/:id',(request,response)=>{
    const id=request.params.id
    const filteredNotes=notes.filter(n=>n.id!=id)

    response.send(filteredNotes)
})

export default notesRouter