import express from 'express'
import blogsRouter from './controller/blogsRouter.js'


const app = express()
app.use(express.json())


app.use('/api/blogs',blogsRouter) //whenevr you get blogs as /api/blogs let it be handled by blogsRoter
export default app