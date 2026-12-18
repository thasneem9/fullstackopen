import dotenv from 'dotenv'
dotenv.config()


const PORT= process.env.PORT

const MONGO_URI=process.env.NODE_ENV==='test'
?process.env.TEST_MONGO_URI
:process.env.MONGO_URI

const SECRET=process.env.SECRET


export {PORT,MONGO_URI,SECRET}