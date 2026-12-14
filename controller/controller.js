const fs = require("fs");
const path= require("path");
const { json } = require("stream/consumers");
const dataf=path.join(__dirname,"../data.json");
function readf(){
const raw =fs.readFile("__dirname")
return JSON.parse(raw).applications;
}
;



function writef(applications){
fs.writeFile(dataf,JSON.stringify(applications),null,2)
}
exports.getallapp=(req,res)=>{};