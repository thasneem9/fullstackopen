import notesRouter from './controller/notesRouter.js' //import and BUILD routes
import express from 'express'

const app=express()

app.use(express.json())
app.use('/api/notes',notesRouter) //activate specific routes accordingly

const errorHandler=(error,request,response,next)=>{
    if(error.name==='CastError'){
        return response.status(400).json({'error':"malformatted id"})
    }else if(error.name==='ValidationError'){
        return response.status(400).json(error.message)//the valid error is automaticaly understandable for users
    }
    next(error)
}
app.use(errorHandler)
export default app