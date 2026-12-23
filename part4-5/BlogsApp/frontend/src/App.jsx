import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs.js'
import LoginForm from './components/LoginForm.jsx'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user,setUser]=useState(false)
  
  const [title,setTitle]=useState('')
  const [author,setAuthor]=useState('')
  const [url,setUrl]=useState('')



  useEffect(() => {//getBLOGS
     async function fetchData(){
     const allBlogs=await blogService.getAll()
    setBlogs(allBlogs)
  }
  fetchData()


  }, [])

  //2. to stay logged in on RELOAD:
  //read from local and reset user fromfalse to object [despite alredy seting in child..need it again [HYDRATION]]
  useEffect(()=>{
       
         const userFromLocalStorage=JSON.parse(window.localStorage.getItem('LoggedUserDetails'))
         setUser(userFromLocalStorage)
  },[])


const handleLogout=()=>{
  window.localStorage.removeItem('LoggedUserDetails')

  setUser(false)
}


const handleCreate=async()=>{
 const newBlog=await blogService.create(
    {title,author,url},//new blogobject
    user
  )
  setBlogs([...blogs,newBlog])

}
  return (
    <>
    { !user &&(
      <LoginForm setUser={setUser}/>
    )}




    {
    user && (
      
      <div>
        <h1>{user.name} loggedIn</h1> <button onClick={handleLogout}>logout</button>
       <h2>blogs</h2>
    
        {blogs?.map(blog =>
          <Blog key={blog.id} blog={blog} />
        )}
        <h1>create new blogs</h1>
        <p > title:</p>
        <input value={title} onChange={(e)=>setTitle(e.target.value)}/>

        <p >author:</p>
        <input value={author} onChange={(e)=>setAuthor(e.target.value)}/>

        <p >url</p>
        <input value={url} onChange={(e)=>setUrl(e.target.value)}/>
        
        <button onClick={handleCreate}>create</button>
      </div>
    )
  }
    </>
  )
}

export default App