import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import express from 'express'
import User from '../models/user.js'
import { SECRET } from '../utils/config.js'

const loginRouter=express.Router()

loginRouter.post('/',async(request,response)=>{
    const {username,password}=request.body
    //check if username exists
    const user=await User.findOne({'username':username})
    if(!user)return response.json({"err":"invalid username"})
        
    //check pwd-compare hashed pas
    const correctPassword=await bcrypt.compare(password,user.passwordHash)
    if(!correctPassword) return response.status(401).json({"err:":"invalid password"})
    
    const userDetails={
        username:username,
        id:user._id
    }
    const token=jwt.sign(userDetails,SECRET)

    response.status(201).json({'token':token,'username':username,'name':user.name,'id':user._id})
})


export default loginRouter