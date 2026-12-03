
import express from 'express'
import dotenv from 'dotenv'


const app=express()

app.use(express.json())
dotenv.config()

const port=process.env.PORT
console.log("port-------",port)

const notes=[
    {
        'id':0,
        'title':'How does Keyboards work?',
        'content':'As soona as you press a key, it closes a circuit, the current which reaches the "keybaord matrix"...click to read more...',
        'imp':true

    },
    {   'id':1,
        'title':'How did the first ever Cell come about to be?',
        'content':'AUthor Nick Lane in his book,"The VItal Question", addresses the questions...click to read more haha',
        'imp':false

    },
    {   'id':2,
        'title':'WHY did i select the HELINSKI COURSE?',
        'content':'Because its so beautifully fulll with exercies!',
        'imp':true

    },
     {   'id':3,
        'title':'im running out of titles',
        'content':'but il never run out of contentttttt!',
        'imp':false

    }
]
app.get('/',(request,response)=>{
    response.send('<p>main page</p>')
})

app.get('/api/notes',(request,response)=>{
    response.send(notes)
})
app.get('/api/notes/:idx',(request,response)=>{
   const id=request.params.idx
   const note=notes.find(n=>n.id==id)
   response.send(`<p>note: ${note?.content}</p>`)
})

app.post('/api/notes',(request,response)=>{
    const newNote=request.body
    console.log("newNote:",newNote)
    //creating new ID manually (not recommended but for fun)
    //find max id and then add 1
    const idList=notes.map(n=>n.id)
    console.log("idList",idList)
    const maxId=Math.max(...idList)
    console.log("maxId:",maxId)

    newNote.id=maxId+1

    const updatedNotes=[...notes,newNote]



    //making sure body is not empty/udef/null
    if(!newNote.content){
        response.status(400).json({'error':'content missing'})
    }else{
         response.send(updatedNotes)
    }

})
app.delete('/api/notes/:id',(request,response)=>{
    const id=request.params.id
    const filteredNotes=notes.filter(n=>n.id!=id)

    response.send(filteredNotes)
})


app.listen(port,()=>{
      console.log(`Server running on ${port}`)
})