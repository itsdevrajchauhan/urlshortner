const express=require("express");
const {connectToMongoDB}=require("./connect");
const urlRoute=require("./routes/url");
const url=require('./models/url');

const app=express();
const PORT =8001;

app.use(express.json());
app.use("/url",urlRoute);

app.get('/:shortId ',(req,res)=>{
    const shortId =req.params.shortId;
    await url.findOneAndUpdate({
        shortId

    },{
        $push: {
            visitHistory: {
            timestamp:Date.now()
            },
        },
    }

);
res.redirect(entry.redirectURL);

})

connectToMongoDB('mongodb://localhost:27017/short-url').then(()=>console.log('mongo DB Connected'))

app.listen(PORT,()=> console.log('Server Started PORT : ${PORT}'));