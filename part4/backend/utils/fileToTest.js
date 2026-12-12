//reversing function

const reverse=(s)=>{
    return s.split('').reverse().join('')
}

const average=(arr)=>{
    const sum= arr.reduce((accumulator,arrItem)=>{
        return accumulator+arrItem

    },0)
    return arr.length==0?0:sum/arr.length
}//0/0 is nAN but we handled it to return 0 if Arr.length is 0
export {reverse,average}