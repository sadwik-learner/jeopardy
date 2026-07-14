const express=require("express");
const app=express();

app.use(express.json());

let books=[
    {
        id:'1',
        title:'book1'
    },
    {
        id:'2',
        title:'book2'
    }
];

app.get('/',(req,res)=>{
    res.json({
        message:"welcome to the book store api",
    });
});

app.get('/get',(req,res)=>{
    res.json(books)
})

app.get('/get/:id',(req,res)=>{
    const book=books.find(item=>item.id===req.params.id);
    if(book){
        res.status(200).json(book);
    }
    else{
        res.status(404).json({
            message:"book not found"
        })
    }
})

app.post('/add',(req,res)=>{
    const newbook={
        id:books.length+1,
        title: `book ${books.length + 1}`
    }
    books.push(newbook)
    res.status(200).json({
        data:newbook,
        message: 'new book added'
    })
})

app.put('/update/:id',(req,res)=>{
    const findc=books.find(bookitem=>bookitem.id===req.params.id)
    if(findc)
    {
        findc.title=req.body.title || findc.title;
    
    res.status(200).json({
        message:"book updated"
    })
}
else{
    res.status(404).json({
        message:'book not found'
    })
}
})

const port=3000;
app.listen(port,()=>{
    console.log("server running");
});
