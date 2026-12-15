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
    
 let likes;
request.body.likes===undefined? likes=0:likes=request.body.likes
if(request.body.title===undefined||request.body.url===undefined){
   return response.status(400).json({'error':'undefined title url'})
}
logger.info("likes:-",likes)


  const blog = new Blog({
      "title": request.body.title,
  "author": request.body.author,
  "url": request.body.url,
  "likes":likes
  })

  blog.save().then((result) => {
    response.status(201).json(result)
  })
})

export default blogsRouter