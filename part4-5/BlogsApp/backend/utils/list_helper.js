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

const mostLikes=(blogs)=>{
    if (blogs.length===0) return null
   //map author: likes
   const authorMap=new Map()
   let max=0;
   let bestAuthor;


   blogs.forEach(b=>{
    if(authorMap.has(b.author)){
        //add to author the likes on this blog
        authorMap.set(b.author, b.likes+authorMap.get(b.author)) //new likes+oldlikes
        if(authorMap.get(b.author)>=max){
            max=authorMap.get(b.author)
            bestAuthor=b.author
        }
        //check if curent value is maximum among the hashmap

        
    }else{
        authorMap.set(b.author,b.likes)
         if(authorMap.get(b.author)>=max){
            max=authorMap.get(b.author)
            bestAuthor=b.author
        }
    }
   })
   


   logger.info('authormap:',authorMap)
   return {
    'author':bestAuthor,
    'likes':max
   }


}

export default {dummy,totalLikes,favoriteBlogs,mostBlogs,mostLikes}

