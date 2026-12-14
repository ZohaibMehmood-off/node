const express = require("express");
const getallapp=require("..controller/controller");
 const router =express.Router(); 


router.get("/", (req, res) => {
    res.send("Applications route");
});

router.get(()=>{});



 module.exports=router;