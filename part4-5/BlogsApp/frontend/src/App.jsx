import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs.js'
import LoginForm from './components/LoginForm.jsx'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user,setUser]=useState(false)


  useEffect(() => {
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


console.log(user)
  return (
    <>
    { !user &&(
      <LoginForm setUser={setUser}/>
    )}

    {
    user && (
      
      <div>
        <h1>{user.name} loggedIn</h1>
       <h2>blogs</h2>
    
        {blogs?.map(blog =>
          <Blog key={blog.id} blog={blog} />
        )}

        
      </div>
    )
  }
    </>
  )
}

export default App