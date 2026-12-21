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

  return (
    <>
    {!user &&(
      <LoginForm setUser={setUser}/>
    )}

    {
    user && (
      
      <div>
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