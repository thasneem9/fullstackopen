import express from 'express'

import {PORT} from './utils/config.js'
import blogsRouter from './controller/blogsRouter.js'


const app = express()
app.use(express.json())


app.use('/api/blogs',blogsRouter) //whenevr you get blogs as /api/blogs let it be handled by blogsRoter


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})