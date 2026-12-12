import express from 'express'
import mongoose from 'mongoose'
import {PORT,MONGO_URI} from './utils/config.js'

const app = express()
app.use(express.json())

const blogSchema = mongoose.Schema({
  title: String,
  author: String,
  url: String,
  likes: Number,
})
//need here fromating id

blogSchema.set('toJSON',{
    transform:(document,copyofDocument)=>{
        copyofDocument.id=copyofDocument._id.toString()
        delete copyofDocument._id
        delete copyofDocument.__v


    }
})
const Blog = mongoose.model('Blog', blogSchema)



mongoose.connect(MONGO_URI, { family: 4 }).then(()=>{
    console.log("MongoDB connected!")
})



app.get('/api/blogs', (request, response) => {
  Blog.find({}).then((blogs) => {
    response.json(blogs)
  })
})

app.post('/api/blogs', (request, response) => {
    console.log("title:",request.body.title)
  const blog = new Blog({
      "title": request.body.title,
  "author": request.body.author,
  "url": request.body.url,
  "likes":request.body.likes
  })

  blog.save().then((result) => {
    response.status(201).json(result)
  })
})


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})