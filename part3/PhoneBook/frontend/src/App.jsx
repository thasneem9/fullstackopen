import axios from 'axios'
import { useEffect,useState} from 'react'
import './app.css'

function App() {
  //const baseUrl='/api/persons'
  const baseUrl='http://localhost:3001/api/persons'
  const [contacts,setContacts]=useState([])
  const [name,setName]=useState('')
  const [number,setNumber]=useState('');
  const [showDetails,setShowDetails]=useState(-1)
  const [error,setError]=useState(null)

const [count,setCount]=useState('')
useEffect(()=>{
  const promise=axios.get(baseUrl)
promise.then((response)=>{
  console.log("  contacts:",response.data);
  setContacts(response.data)


})



},[])//for initial render sstcontacts to display them

console.log("-- contacts:",contacts)

useEffect(()=>{
  axios.get(baseUrl+'/info')
.then(response=>{
  setCount(response.data.count)

})
},[contacts])

const handleViewContact=(id)=>{
  
  console.log("REGISTERED UR CLICK")
  const promise=axios.get(baseUrl+`/${id}`)
  promise.then(response=>{
    console.log(response.data)
    setShowDetails(id)
  }).catch(error=>console.log('eror :',error.message))


}
const handleDelete=(id)=>{
  const promise=axios.delete(baseUrl+`/${id}`)
  promise.then(response=>{
    console.log("deleted id",response.data)
    setContacts(contacts.filter(c=>c.id!=id))

  }).catch(error=>{
    console.log("error:",error)
  })


}



const handleAdd=()=>{
    const newPerson={
      "name":name,
      "number":number
    }
    //check if it exists
    const existingPerson=contacts.find(c=>c.name.toLowerCase()==name.toLowerCase())

  if(existingPerson){
      console.log("found duplicate!",existingPerson)

      const promise=axios.put(baseUrl,newPerson)
      promise.then(response=>{
        const updatedContact=response.data
        //update contacts array by first removing it then adding it
      setContacts(contacts.filter(c=>c.name.toLowerCase()!=name.toLowerCase())
                            .concat(updatedContact))
      
      })
  }else{
      const promise=axios.post(baseUrl,newPerson)
      promise.then(response=>{
        console.log(response.data)
        setContacts([...contacts,response.data])
        setName('')
        setNumber('')
      }).catch(error=>{
        console.log("error adding contact:",error.response.data.error)
        setError(error.response.data.error)
      })

  }
}



  return (
  <>
  <h1>Contacts:</h1>
 


  {contacts.map(c=>(
    
     <div key={c.id}  className='contact'>
          <h2>{c.id}</h2>
        <p onClick={()=>handleViewContact(c.id)}>contact: {c.name}</p>
        
        {showDetails==c.id && <>
        <p>number: {c.number}</p>
        <button onClick={()=>handleDelete(c.id)}>delete</button>
        </>}
    </div>

  ))
  }



  <h3>Add New Contact:  </h3>
  {error?<p> error:{error}</p>:''}
  <label>name:</label>
  <input type='text' value={name} onChange={(e)=>setName(e.target.value)}></input>
  <label>number:</label>
  <input type='number' value={number} onChange={(e)=>setNumber(e.target.value)}></input>
  <button onClick={handleAdd}>Add</button>

  <h4>total count:{count}</h4>




  </>
  )
}

export default App
