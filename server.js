const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
app.use(express.json());
const port = process.env.PORT;
app.get('/',(req,res)=>{
    res.send('Hello World!');
});
app.get('/api/status',(req,res)=>{
    res.json({status:'API is running'});
});
app. get('/login', (req, res) =>{res.json("login successfully ") ;}) ;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
    console.log(`http://localhost:${port}`);
});
