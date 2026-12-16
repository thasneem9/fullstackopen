import mongoose from 'mongoose'
import {MONGO_URI} from '../utils/config.js'
import logger from '../utils/logger.js'


const blogSchema = mongoose.Schema({
  title: String,
  author: String,
  url: String,
  likes: Number,
})
//need here fromating id

blogSchema.set('toJSON',{
    transform:(document,copyofDocument)=>{
        copyofDocument.id=copyofDocument._id.toString()
        delete copyofDocument._id
        delete copyofDocument.__v


    }
})



mongoose.connect(MONGO_URI, { family: 4 }).then(()=>{
    logger.info("MongoDB connected---!",MONGO_URI)
})

export default mongoose.model('Blog', blogSchema)