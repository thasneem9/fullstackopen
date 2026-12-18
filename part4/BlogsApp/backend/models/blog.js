import mongoose from 'mongoose'


const blogSchema = mongoose.Schema({
  title: String,
  author: String,
  url: String,
  likes: Number,
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User'
  }
})
//need here fromating id

blogSchema.set('toJSON',{
    transform:(document,copyofDocument)=>{
        copyofDocument.id=copyofDocument._id.toString()
        delete copyofDocument._id
        delete copyofDocument.__v


    }
})




export default mongoose.model('Blog', blogSchema)