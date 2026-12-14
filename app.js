const express =require("express");
const app =express()
const route = require("./routes/applications");
app.use(express());


app.get("/applications", applicationsrouter);
app.use((req,res,next)=>{
console.log(`${req.method} ${req.url}`);
next();
});

app.listen(3000,()=>{console.log("running om local host 3000");});


app.listen(3000,()=>{console.log("http://localhost:3000/")});