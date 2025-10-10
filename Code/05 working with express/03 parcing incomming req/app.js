const http = require('http');

const adminRoute=require('./Routes/admin')

const express = require('express');
// add body parsor
const bodyParser=require('body-parser');

const app = express();

// urlencoded parse the body and call next() internall so we do not need to parse body which we were doing earlier
app.use(bodyParser.urlencoded())

app.get('/favicon.ico', (req, res,next) => {
    res.status(204);
});

app.use('/add-products',(req, res, next) => {

    // we have added form here
    res.send('<form action="/product" method="POST"><input type=text name=title><button type="submit">add Product</button></form>');
});

// add another path for product
// this get executed for get request as well , so relcaed use to 'POST'
app.post('/product',(req,res,next)=>{
    // this will log undefined becuase req does not try to parse the body
    // so we need to parse the body which code was added in 1 st middleware
    // so install body-parser dependancy

    console.log(req.body);
    // here we have redirect method ealier we need to set status code maually
    res.redirect('/')
})

app.use('/',(req, res, next) => {

    res.send('<h1>Hello from Express!</h1>');
});

app.listen(3000);
