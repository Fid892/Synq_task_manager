const express = require("express");
const Workspace = require("../models/Workspace");
const protect = require("../middleware/authMiddleware");

const router = express.Router();
router.post("/",protect,async(req,res)=>{
    try{
        const {name,description}=req.body;
        const workspace= await Workspace.create({
            name,
            description,
            owner:req.user._id,
            members:[req.user._id]
        });
        res.status(201).json(workspace);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

module.exports = router;