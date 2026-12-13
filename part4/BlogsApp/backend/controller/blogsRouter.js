import express from 'express'
import Blog from '../models/blog.js'
import logger from '../utils/logger.js'

const blogsRouter=express.Router()

blogsRouter.get('/', (request, response) => { //dont type "/api/blogs" again!!!!!!!
  Blog.find({}).then((blogs) => {
    response.json(blogs)
  })
})

blogsRouter.post('/', (request, response) => {
    logger.info("title:",request.body.title)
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

export default blogsRouter