const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");
const mail = require("../services/emailService");

console.log("SIGNUP REQUEST RECEIVED");
const signupUser = async (req, res) => {
    console.log(req.body);
   const errors = validationResult(req);

if (!errors.isEmpty()) {
  return res.status(400).json({
    success: false,
    errors: errors.array()
  });
}
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    await mail(
    email,
    name,
    "Welcome to Roamly",
    "Your account has been created successfully."
    );
    res.status(201).json({
  message: "User registered successfully",
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
  },
});
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const loginUser = async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user = await User.findOne({email});
        if(!user){
           return res.status(400).json({
            message:"User not found",
           });
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({
                message:"Invalid password",
            });
        }
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );
    await mail(
    user.email,
    user.name,
    "Login Alert",
    "You have successfully logged into your Roamly account."
    );
        res.status(200).json({
            message:"Login successful",
            token,
        });
    } catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
};

module.exports = { signupUser,loginUser };