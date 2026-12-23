import axios from 'axios'
const baseUrl = '/api/blogs'

const getAll = async() => {
try{
    const response =await axios.get(baseUrl)
  console.log("blogs:",response.data)
  return response.data

}catch{error=>{
  console.log(error.message)
}}
  
}


const create = async(newBlog,user) => {
  console.log("user:",user)
    const token=`Bearer ${user.token}`
    console.log("token for crating newblog:",token,"newblog:",newBlog)
    const config = {
              headers: { Authorization: token }
                  }
    //-----------------------------------
    try{
        const response =await axios.post(baseUrl,newBlog,config)
        console.log("response newblog:",response.data)
        return response.data
    }catch{error=>{
        console.log(error.message)
      }}
    
}


export default { getAll,create }