
import app from './app.js'
import {PORT,MONGO_URI} from './utils/config.js'
import mongoose from 'mongoose'
import logger from './utils/logger.js'


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})