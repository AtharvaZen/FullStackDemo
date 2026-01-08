import express from 'express';
const app = express();

const port = process.env.PORT || 3000;


//get a list of of five jokes
app.get('/api/jokes', (req,res)=>{
    const jokes=[
        {
            id:1,
            title:"first joke",
            des: "this is the first joke"
        },
        {
            id:2,
            title:"second joke",
            des: "this is the second joke"
        },
        {
            id:3,
            title:"third joke",
            des: "this is the third joke"
        },
        {
            id:4,
            title:"fourth joke",
            des: "this is the fourth joke"
        },
        {
            id:5,
            title:"fifth joke",
            des: "this is the fifth joke"
        },
       
    ]
    res.send(jokes)
})


app.get('/', (req,res)=>{
    res.send('Hello World!');
});

app.listen(port, ()=>{
    console.log("listening on port 3000");
    
})