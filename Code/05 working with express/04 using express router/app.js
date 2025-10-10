
const adminRoute=require('./Routes/admin');
const userRoute=require('./Routes/shop');

const express=require('express');
const bodyParser=require('body-parser');

const app = express();


app.use(bodyParser.urlencoded())

app.get('/favicon.ico', (req, res,next) => {
    res.status(204);
});

app.use(adminRoute);
app.use(userRoute);

// added code ofr unhandled rout
app.use((req,res,next)=>{
    res.status(404).send('<h1>Page Not found</h1>')
})

app.listen(3000);
