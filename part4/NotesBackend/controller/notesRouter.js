import express from 'express'
import Note from '../models/note.js'
import logger from '../utils/logger.js'
const notesRouter=express.Router()



notesRouter.get('/',async(request,response)=>{ 
    const notes=await Note.find({})
        logger.info("getNotes:",notes)
        response.json(notes)

})
notesRouter.get('/:idx',async(request,response)=>{
   const id=request.params.idx
   const note=await Note.findById(id)
   logger.info("note",note)
    response.send(note)


})

notesRouter.post('/',async(request,response,next)=>{
  try{
      const newNote=request.body
    console.log("newNote:",newNote)

    const note= new Note({
    "title":newNote.title,
    "content":newNote.content,
    "imp":newNote.imp
    })
 const savedNote=  await note.save()
 response.status(201).json(savedNote)
}catch(error){
    next(error)

  }


})

notesRouter.delete('/:id',async(request,response)=>{
    const id=request.params.id
    const deletedNote=await Note.findByIdAndDelete(id)
    response.json(deletedNote)
})

export default notesRouter