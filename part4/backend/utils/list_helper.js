

const dummy=(blogs)=>{
    return 1
}

const totalLikes=(blogs)=>{
    const result=blogs.reduce((acc,item)=>{
        return acc+item.likes
    },0)
    return result

}
export default {dummy,totalLikes}
