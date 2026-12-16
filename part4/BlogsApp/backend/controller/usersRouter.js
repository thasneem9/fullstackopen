import express from 'express'
import bcrypt from 'bcrypt'
import User from '../models/user.js'
const userRouter=express.Router()

userRouter.post('/',async(request,response)=>{
    const {username,name,password}=request.body

    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    const user=await new User({
        username,
        name,
        passwordHash
    })
    const savedUser=await user.save()
    response.status(201).send(savedUser)


})

userRouter.get('/',async(Request,response)=>{
    const users=await User.find({})
    response.send(users)

})

export default userRouter