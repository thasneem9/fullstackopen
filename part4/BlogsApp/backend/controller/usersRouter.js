import express from 'express'
import bcrypt from 'bcrypt'
import User from '../models/user.js'
const userRouter=express.Router()

userRouter.post('/',async(request,response,error)=>{
    try{
        const {username,name,password}=request.body
if(password.length<3){
    return response.status(400).json({"error":"passw must be min 3 char long"})
}
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password, saltRounds)

    const user=await new User({
        username,
        name,
        passwordHash
    })
    const savedUser=await user.save()
    response.status(201).send(savedUser)
    }catch(error){
        next(error)
    }


})

userRouter.get('/',async(Request,response)=>{
    const users=await User.find({}).populate('blogs')
    response.send(users)

})

export default userRouter