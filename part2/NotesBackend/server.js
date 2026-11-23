import express from 'express'
import cors from 'cors'
const app=express()
app.use(cors())
const notes=[
    {

    "id":0,
    "content":"i like json"

},

{
    "id":1,
    "content":"i like apples"

},

{
    "id":2,
    "content":"i like oranges"

}
]

app.get('/api/notes',(request,response)=>{
    response.send(notes)
})

app.listen(3001,()=>{
    console.log("listening on 3001");
})