// we have 3rd party package node 
// run command npm install --save-dev nodemon so it will install as dev dependency
// it will modify package.json with dev dependecy section

// we can packag-lock.json file get added which is used to keep track of version ^ install latest version
// so whenever we run npm install it will go throw packlock.json file and install dependecy requ for project

//modify start script to nodemon app.js . if we try to run nodemon app.js it will give error because it will try 
// to find global pack but nodemon in local package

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