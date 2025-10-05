
// we need to import http as it is package which provide the create server metho
const http=require('http');
const fs=require('fs');

const server=http.createServer((req,res)=>{
    const url=req.url;

    if(url==='/'){
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<body><form action="/message" method="POST"><input type="text" name="message"><button type="submit">send</button></form></body>')
    res.write('</html>');
    // this statment tell node js to return from here do not execulte next code
    return res.end();
    };

    if(url==='/message'){
        fs.writeFileSync('message.txt','dummy');
        res.statusCode=302;

        // it retunr to the / localtion
        res.setHeader('location','/');
        return res.end();

    }

    console.log(req.method,req.headers,req.url);
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<body><h1>Welcome To node Js</h1></body>')
    res.write('</html>');

    //this is part where node js send it back to the client
    res.end();

});

server.listen(3000);