
// we need to import http as it is package which provide the create server metho
const http=require('http');

const server=http.createServer((req,res)=>{
    console.log(req.method,req.headers,req.url);
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<body><h1>Welcome To node Js</h1></body>')
    res.write('</html>');

    //this is part where node js send it back to the client
    res.end();

});

server.listen(3000);