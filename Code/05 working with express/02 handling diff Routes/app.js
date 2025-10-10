const http = require('http');

const express = require('express');

const app = express();


app.get('/favicon.ico', (req, res,next) => {
    res.status(204);
});

app.use('/',(req,res,next)=>{
    console.log('This always run');
    next();
})

app.use('/add-products',(req, res, next) => {
    console.log('In another middleware!');
    res.send('<h1>The add product page !!</h1>');
});


// it will handle any request which will get start with '/' or '/add-product'
// as we have /add-product route, when user visit this route it will not reach out to this route
app.use('/',(req, res, next) => {
    console.log('In another middleware!');
    res.send('<h1>Hello from Express!</h1>');
});

app.listen(3000);
