const http = require('http');

// run the command npm install --save express as production dependecy
const express = require('express');

const app = express();


app.get('/favicon.ico', (req, res,next) => {
    res.status(204);
});

// app.use will be executed for every incomming request
// here next is function 

app.use((req, res, next) => {
    console.log('In the middleware!');
    next(); // Allows the request to continue to the next middleware in line
});

app.use((req, res, next) => {
    console.log('In another middleware!');

    // here we do not need to manually set header by using send . express automatically set the header 
    res.send('<h1>Hello from Express!</h1>');
});


// we can skip this step here
// const server = http.createServer(app);

app.listen(3000);
