
import app from './app.js'
import {PORT,MONGO_URI} from './utils/config.js'
import mongoose from 'mongoose'

import logger from './utils/logger.js'

mongoose.connect(MONGO_URI, { family: 4 }).then(()=>{
    logger.info("MongoDB connected---!",MONGO_URI)
})
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})