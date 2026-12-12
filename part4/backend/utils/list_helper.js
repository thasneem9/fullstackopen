import logger from "../utils/logger.js"


const dummy=(blogs)=>{
    return 1
}

const totalLikes=(blogs)=>{
    const result=blogs.reduce((acc,item)=>{
        return acc+item.likes
    },0)
    return result

}

const favoriteBlogs=(blogs)=>{
    //loop through ARRAY CHECK PROPERTY "likes" sleect max
  if  (blogs.length===0 )return null
    let max=0;
    let fav;
    blogs.forEach(b=>{
        if(b.likes>=max){
            max=b.likes
            fav=b
        }
    })
    return fav
    }

const mostBlogs=(blogs)=>{

    const authorMap=new Map() //author: blogCount
    blogs.forEach(b=>{
        if(authorMap.has(b.author)){
            authorMap.set(b.author,authorMap.get(b.author)+1)
            
        }else{
            authorMap.set(b.author,1) 
        }
    })
    const blogsCount=Math.max(...authorMap.values() )
    const authorMa

    let author;
    for (let x of authorMap.keys() ){
        if(authorMap.get(x)===blogsCount){
            author=x
        }
    }
    return {
        'author':author,
        'blogs':blogsCount
        }
}

export default {dummy,totalLikes,favoriteBlogs,mostBlogs}

