import axios from 'axios'
import { useEffect, useState } from 'react'

function App() {
  const [notes,setNotes]=useState([])

  useEffect(()=>{
    const promise=axios.get('http://localhost:3001/api/notes')
promise.then((response)=>{
  setNotes(response.data)
})

  },[])
  console.log("data:",notes)
  return (
   <>
   </>
  )
}

export default App
