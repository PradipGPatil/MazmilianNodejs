// here in order to start node js we need to manually run node app.js on termina

// 1 run npm init on terminal, it will create package.json file which is used 
/* here start is default world which is identified by nodejs*/

// we can "start server":"node app.js" but we need to run npm run start server instead of npm start

const http=require('http');
const fs= require('fs');

const server=http.createServer((req,res)=>{
    const url=req.url;
    const method=req.method;
    if(url==='/'){

    res.write('<html>');
    res.write('<head>1 st page</head>')
    res.write('<body><form action="/message" method="POST"><input type="text" name="message"><button type="submit">send</button></form></body>')
    res.write('</html>')
    return res.end();
    }
    if(url==='/message' && method==='POST'){
        const body=[];

        // data received as check 
        req.on('data',(chunk)=>{
            console.log(chunk);
            body.push(chunk);

        });
        // once data finish, end event get occured
        req.on('end',()=>{
            // buffer is like bus stop where we can work 
            const parsData=Buffer.concat(body).toString();
            const text=parsData.split('=')[1];
             fs.writeFileSync('test.txt',text);


        })
       
        res.statusCode=302;
        res.setHeader('location','/');
        return res.end()
    }

    res.setHeader('content-type','text/html');
    res.write('<html>');
    res.write('<head>My page</head>')
    res.write('<body><h1>my node js response</h1></body>')
    res.write('</html>')
});

server.listen(3000);