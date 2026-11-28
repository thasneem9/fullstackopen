import axios from  'axios'
import { useEffect, useState } from 'react'


function App() {
  
  const [notes,setNotes]=useState([])
  const [content,setContent]=useState([''])
  const newNote={'id':0,'content':''}

  const baseUrl='http://localhost:3001/'

  const handleAddNotes=()=>{
        newNote.content=content

    const promise=axios.post(baseUrl+`api/notes`,newNote)
    promise.then(request=>{

      setNotes(request.data)
    })
    


  }


  useEffect(()=>{
    const promise=axios.get(baseUrl+'api/notes')
    promise.then((response)=>{
    setNotes(response.data)
})


  },[])
  console.log("data:",notes)
  return (
   <>
   <h1>Notes</h1>
   {notes?.map(n=>
    (<div key={n.id}>
    <p>{n.content}</p>
    </div>)
   )}

   <h1>add note</h1>
   <input onChange={(e)=>setContent(e.target.value)} value={content}></input>
   <button onClick={handleAddNotes}> add note</button>
   </>
  )
}

export default App
