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
    let max=0;
    let fav;
    blogs.forEach(b=>{
        if(b.likes>=max){
            max=b.likes
            fav=b
        }
    })
    logger.info("fav one:",fav)

    return fav
    }

export default {dummy,totalLikes,favoriteBlogs}

