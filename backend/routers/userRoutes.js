const express=require("express");
const {registerUser}=require("../controllers/userControllers");

const router=express.Router();

const app=express();

app.use(function(req,res,next){
    console.log('this i s router level');
    next();
});
router.post("/register",registerUser);

module.exports=router;
