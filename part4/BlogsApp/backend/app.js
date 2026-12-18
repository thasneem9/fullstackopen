import express from 'express'
import blogsRouter from './controller/blogsRouter.js'
import userRouter from './controller/usersRouter.js'
import loginRouter from './controller/loginRouter.js'

const app = express()
app.use(express.json())


app.use('/api/blogs',blogsRouter) 
app.use('/api/users',userRouter) 
app.use('/api/login',loginRouter)

const errorHandler=(error,request,response,next)=>{
    if(error.name==='ValidationError'){
          return response.status(400).json({"error":error.message})
    }
next(error)
}
app.use(errorHandler)

export default app