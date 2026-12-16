import mongoose from 'mongoose'
import Blog from './blog.js'

const userSchema=mongoose.Schema({
    username:{
        type:String,
        required:true,
        minlength:3,
        unique:true
    },
    name:String,
    passwordHash:{
        type:String,
        required:true,
        minlength:3
    },
    blogs:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Blog'
    }
    ]
})
userSchema.set('toJSON',{
    transform:(document,copyofDocument)=>{
        copyofDocument.id=copyofDocument._id.toString()
        delete copyofDocument._id
        delete copyofDocument.__v

    }
})
export default mongoose.model('User',userSchema)