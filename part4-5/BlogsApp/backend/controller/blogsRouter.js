import express from 'express'
import Blog from '../models/blog.js'
import User from '../models/user.js'
import logger from '../utils/logger.js'
import { SECRET } from '../utils/config.js'
import jwt from 'jsonwebtoken'
import user from '../models/user.js'

const blogsRouter=express.Router()

const userExtractor=async(request,_,next)=>{ //just find user from req and save to request.user for later use

    const decodedToken=jwt.verify(request.token,SECRET)
    const user=await User.findById(decodedToken.id)// verifies the token holder stil exists in db
    if(!user) return response.status(401).json({"error":"user not found"})
    request.user=user
    return next()
}

blogsRouter.get('/', async( request,response) => { //dont type "/api/blogs" again!!!!!!!
 const notes=await  Blog.find({}).populate('user',{username:1,name:1,id:1})
 response.json(notes)
})

 
blogsRouter.post('/', userExtractor,async(request, response,next) => {
  try{
  
  //no need: const tokenPayload=jwt.verify(request.token,SECRET)
  const userId=request.user.id

  //const user=await User.findById(userId)//no need to find user every request
  const user=request.user

    const {title,author,url}=request.body
 let likes;
request.body.likes===undefined? likes=0:likes=request.body.likes
if(request.body.title===undefined||request.body.url===undefined){
   return response.status(400).json({'error':'undefined title url'})
}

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
    next(error)

  }
 
})

blogsRouter.delete('/:id',userExtractor,async(request,response,next)=>{
  try{
    //is the loggedinuserID===blogs'user id?
    //const tokenPayload=jwt.verify(request.token,SECRET)
    //const userId=tokenPayload.id
    const userId=request.user.id
    const blog=await Blog.findById(request.params.id)
    //wrong:findOne({`user._id.toString()`:userId})
    //bcs: id is an object need to convert id to string
    //hence fetch bloguserid conevrt tos tirng then compare
    const authorId= blog.user._id.toString()
    //const ids=[authorId,userId]
    //    logger.info("ids",ids)
    const match= userId===authorId
    if(!match) return response.status(403).send("unauthorized to delete")

    //else delete:
    console.log("recieved id: ",request.params.id)
    const deleted= await Blog.findByIdAndDelete(request.params.id)
  
    logger.info("deleted",deleted)
    response.send(deleted)
  }catch(error){
        next(error)
  }
})
blogsRouter.put('/:id',userExtractor,async(request,response)=>{
  const { title, author, url, likes } = request.body
const blogtoUpdate=Blog.findById(request.params.id)
const authorId=blogtoUpdate._id
const match= user.id===authorId
    if(!match) return response.status(403).send("unauthorized to update")

  const updatedBlog= await Blog.findByIdAndUpdate(
    request.params.id,
 { title, author, url, likes },
   { new: true, runValidators: true }
  )
  logger.info("updated:",updatedBlog)
  response.send(updatedBlog)
})
export default blogsRouter