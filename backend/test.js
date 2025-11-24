const express=require('express');
const app=express();
const port=8080;

app.get('/', (req,res)=>{
    res.send('Hello World from express!');
    console.log('Request received at /');
});

app.listen(port, ()=>{
    console.log('Test React App running on port:-'+port);
});