import bcrypt from "bcryptjs";
import validator from "validator";

import User from "../models/User.js";
import { generateToken } from "../services/tokenService.js";

//#region REGISTER
export const registerUser = async (req, res) => {
  try {
   const { firstName, middleName, lastName, email, password } = req.body;
   
   //Validation
    if(!firstName || !lastName || !email || !password){
      return res.status(400).json({
        success: false,
        message: "All fields except middle name are required"
      });
    }

    if(!validator.isEmail(email)){
      return res.status(400).json({
        sucess: false,
        message: "Invalid email"
      });
    }

    if(password.length < 6){
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long"
      });
    }

    //Check if user already exists
    const existingUser = await User.findOne({ email});

    if(existingUser){
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    //Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //Create user
    const user = await User.create({
      firstName,
      middleName,
      lastName,
      email,
      password: hashedPassword
    });

    //Token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      data: {
        user: {
          id: user._id,
          firstName: user.firstName,
          middleName: user.middleName,
          lastName: user.lastName,
          email: user.email
        }
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server error ${error.message}`
    });
  }
};
//#endregion

//#region LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    //Check fields
    if(!email || !password){
      return res.status(400).json({
        success: false,
        message: "Please provide an email and password"
      });
    }

    //Find user
    const user = await User.findOne({ email });
    
    if(!user){
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    //Compare password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if(!isMatch){
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    //Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      message: "User logged in successfully",
      data: {
        user: {
          firstName: user.firstName, 
          middleName: user.middleName,
          lastName: user.lastName,
          email: user.email
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server error ${error.message}`
    });
  }
};
//#endregion