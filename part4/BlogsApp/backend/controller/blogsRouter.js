import express from 'express'
import Blog from '../models/blog.js'
import User from '../models/user.js'
import logger from '../utils/logger.js'

const blogsRouter=express.Router()

blogsRouter.get('/', async( request,response) => { //dont type "/api/blogs" again!!!!!!!
 const notes=await  Blog.find({}).populate('user',{username:1,name:1,id:1})
 response.json(notes)
})


blogsRouter.post('/', async(request, response) => {
  try{
      const {title,author,url,userId}=request.body
 let likes;
request.body.likes===undefined? likes=0:likes=request.body.likes
if(request.body.title===undefined||request.body.url===undefined){
   return response.status(400).json({'error':'undefined title url'})
}
logger.info("userId:-",userId)

const user=await User.findById(userId)

logger.info("user:-",user)
if(!user) return response.status(400).json({"invaliduserID error": userId})
  

  const blog = await new Blog({
      "title": title,
  "author": author,
  "url": url,
  "likes":likes,
  "user":user._id //!!!!!!!!!!!!!
  })

  const savedBlog=await blog.save()
   
    //------------------------------------------
  //append id to user model blogarray to popualte later
    //push blogId to user model
    const updatedUser=await User.findByIdAndUpdate(
      userId,
      { $push: {blogs: savedBlog._id}},
      {new: true, runValidators: true }
    )

     response.status(201).json(savedBlog)

  }catch(error){
    logger.error("error posting:",error)

  }
 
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