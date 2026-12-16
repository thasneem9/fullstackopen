import express from 'express'
import blogsRouter from './controller/blogsRouter.js'
import userRouter from './controller/usersRouter.js'


const app = express()
app.use(express.json())


app.use('/api/blogs',blogsRouter) 
app.use('/api/users',userRouter) 



export default app