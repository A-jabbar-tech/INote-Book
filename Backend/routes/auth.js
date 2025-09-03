const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const fetchuser = require("../middleware/fetchuser")

const jwt_secret = "secreteverytimenothing"
let success = false
// ___________________________________________-----ROUTE 1----________________________________________________________

// creating user using POST : "api/auth/createuser"  . No login required

router.post(
  "/createuser",
  [
    body("name", "Enter a valid name").isLength({ min: 3 }),
    body("email", "Enter a valid e-mail").isEmail(),
    body("password", "Password must be atleast 8 characters long").isLength({
      min: 8,
    }),
  ],
  async (req, res) => {

    // if there are errors , this return bad request and the errors

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    // using try catch to catch error in code

    try {

        // checks wheather the user email exists already :

      let user = await User.findOne({ email: req.body.email });
      if (user) {
        success = false
        return res.status(400).json({ error: "sorry a user with this email already exists" , success });
      }

     
      const salt = await bcrypt.genSalt(10)
      const secpass = await bcrypt.hash(req.body.password , salt);


      // creates new user
      user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: secpass,
      });

      const data =  { 
        user : {
          id : user.id
        }
      }
      const AuthToken = jwt.sign(data , jwt_secret);
      success = true
      return res.json({message: "User created successfully" , success, AuthToken});

    } catch (err) {
      return res.status(500).json({ error: "internal server error" });
    }
  }
);

// ___________________________________________-----ROUTE 2----________________________________________________________

// Authenticate a user using POST : "api/auth/login"  .no  login required


router.post( "/login", [
    body("email", "Enter a valid e-mail").isEmail() , 
    body("password", "Password cannot be blank").exists(), 
  ],async (req, res) => {


    // if there are errors , this return bad request and the errors

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    // destructuring pass , email of sended request 
    const {email , password} = req.body
    try {
      // finding that user with that email from user database
      let user = await  User.findOne({email});
      if(!user){
        return res.status(400).json({error : "Please try to Login with correct credentials"});
      }
      // compairing password of user if email matches
      const passwordcompare = await bcrypt.compare( password , user.password) ;
      if (!passwordcompare){
        success = false;
        return res.status(400).json({error : "Please try to Login with correct credentials"});
      }
      // destructuring id of user 
      const data =  { 
        user : {
          id : user.id
        }
      }
      const AuthToken = jwt.sign(data , jwt_secret);
      success = true;
      return res.json({message: "Logedin Successfully",success, AuthToken});

    } catch (err) {
      return res.status(500).json({ error: "internal server error" });
    }

  }
)



// ___________________________________________-----ROUTE 3----________________________________________________________

// getting logenin of  user details using POST : "api/auth/getuser"  .  login required

router.post( "/getuser", fetchuser , async (req, res) => {

  try {
    // getting id from middleware fetchuser 
    const userId = req.user.id
    const user = await User.findById(userId).select("-password");
    res.send(user)
  } catch (err) {
      return res.status(500).json({ error: "internal server error" });
    }

  }
)






module.exports = router;

