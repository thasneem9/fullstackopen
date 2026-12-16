import express from 'express'
import Blog from '../models/blog.js'
import logger from '../utils/logger.js'

const blogsRouter=express.Router()

blogsRouter.get('/', async( request,response) => { //dont type "/api/blogs" again!!!!!!!
 const notes=await  Blog.find({})
 response.json(notes)
})


blogsRouter.post('/', async(request, response) => {
    
 let likes;
request.body.likes===undefined? likes=0:likes=request.body.likes
if(request.body.title===undefined||request.body.url===undefined){
   return response.status(400).json({'error':'undefined title url'})
}
logger.info("likes:-",likes)


  const blog = await new Blog({
      "title": request.body.title,
  "author": request.body.author,
  "url": request.body.url,
  "likes":likes
  })

  blog.save()
    response.status(201).json(blog)
 
})

blogsRouter.delete('/:id',async(request,response)=>{
  try{
    console.log("recieved id: ",request.params.id)
    const deleted= await Blog.findByIdAndDelete(request.params.id)
    
  logger.info("deleted",deleted)
  response.send(deleted)
  }catch(error){
    response.status(400).json({'error':error})
  }
})
blogsRouter.put('/:id',async(request,response)=>{
  const { title, author, url, likes } = request.body

  const updatedBlog= await Blog.findByIdAndUpdate(
    request.params.id,
 { title, author, url, likes },
   { new: true, runValidators: true }
  )
  logger.info("updated:",updatedBlog)
  response.send(updatedBlog)
})
export default blogsRouter