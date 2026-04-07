const express = requier ('express');
const app = express();

app.use((req,res,next)=>{
    console.log('time:',Date.now ());
    next();
})

app.get('/',(req,res)=>{
    res.send('hello world');
})