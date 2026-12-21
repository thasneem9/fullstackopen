import express, { response } from 'express'
import blogsRouter from './controller/blogsRouter.js'
import userRouter from './controller/usersRouter.js'
import loginRouter from './controller/loginRouter.js'
import cors from 'cors'
import {MONGO_URI} from './utils/config.js'
import mongoose from 'mongoose'
import logger from './utils/logger.js'

mongoose.connect(MONGO_URI, { family: 4 }).then(()=>{
    logger.info("MongoDB connected---!",MONGO_URI)
}).catch(error=>{
  logger.error("mongo conn err",error)
})
const app = express()
app.use(express.json())
app.use(cors())

const tokenExtractor=(request,_,next)=>{
  try{
      const authorization=request.get('authorization')
    if(authorization && authorization.startsWith('Bearer ')){
        request.token= authorization.replace('Bearer ','')
     }else{
        request.token=null
     }
     return next()
  }catch(error){
    next(error)
  }

 
}

app.use(tokenExtractor)
app.use('/api/blogs', blogsRouter) 
app.use('/api/users',userRouter) 
app.use('/api/login',loginRouter)

const errorHandler=(error,_,response,next)=>{
    if (error.name === 'CastError') {
        return response.status(400).send({ error: 'malformatted id' })
    }else if(error.name==='ValidationError'){
        return response.status(400).json({"error":error.message})
    }else if(error.name==='JsonWebTokenError'){
        return response.status(401).json({ error: 'token invalid' })
    }
next(error)
}
app.use(errorHandler)

export default app