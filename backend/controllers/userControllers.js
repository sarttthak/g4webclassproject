const User=require("../models/userModel");
const jwt=require("jsonwebtoken");
const {default: mongoose} = require("mongoose");
const generateToken=require("../utils/generateTokens");
const bcrypt=require("bcrypt");


const registerUser=async (req,res)=>{
    const {firstName,lastName,email,password}=req.body;

    if(!firstName || !email || !password){
       return res.status(400).send({message:"Please fill all the fields"});
    }

    //check the user exists
    try {
        const userExists=await User.findOne({email});
    if(userExists){
       return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword=await bcrypt.hash(password, 10);



    const newUser=new User({
        firstName,
        lastName,
        email,
        password:hashedPassword
    });

    await newUser.save();
    const token=generateToken(newUser);

    return res.status(201).json({message:"user created", token});
    } catch (error) {
        return res.status(500).json({message:"Error creating user", error: error.message});
        
    }

    



}


const loginUser=async (req,res)=>{
    const {email,password}=req.body;

    if(!email || !password){
       return res.status(400).send({message:"Please fill all the fields"});
    }

    const userExists=await User.find({email});

    if(!userExists){
        return res.status(400).json({message:"User does not exist"});
    }

    // if(userExists.password !== req.body.password){
    //     return res.status(400).json({message:"Invalid credentials"});
    // }

    const isValid=await bcrypt.compare(password, userExists.password);
    if(!isValid){
        return res.status(400).json({message:"Invalid credentials"});
    }

    const token=generateToken(userExists);
    res.status(200).json({message:"User logged in successfully", token});
}

module.exports={registerUser}