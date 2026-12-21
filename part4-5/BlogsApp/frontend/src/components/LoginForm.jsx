import axios from "axios"
import { useState } from "react"


const LoginForm=({setUser})=>{
    const [username,setUsername]=useState('')
    const [password,setPassword]=useState('')

  


 const handleLogin=async()=>{
    try{
        const credentials={
            "username":username,
            "password":password
        }
        const response=await axios.post('/api/login',credentials)
        console.log("logedin:",response.data)
        setUser(response.data.token)
    
       
    }catch(error){
        console.log("err",error)
    }
 }


    return(
        <>
        <h1>Login page</h1>
        <div>

        <label>username</label>
        <input value={username}onChange={(e)=>setUsername(e.target.value)}/>
        <br/>
        
        <label>password</label>
        <input type="password" value={password}onChange={(e)=>setPassword(e.target.value)}></input>
        </div>

        <button onClick={handleLogin}>Login</button>
        
        
        </>
    )
}

export default LoginForm