const express = require("express");
const { body } = require("express-validator");
const { loginLimiter } = require("../middleware/rateLimiter");
const { registerUser,loginUser, signupUser } = require("../controllers/authcontroller");
const router = express.Router();

const signupValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required"),

  body("email")
    .isEmail()
    .withMessage("Invalid email"),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
];


router.post("/signup", signupValidation,signupUser);


router.post("/login",loginLimiter,loginUser);
module.exports = router;