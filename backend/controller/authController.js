import User from "../model/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";  // ✅ Add this import
import { genToken } from "../config/token.js"; // existing token generator

// 🧩 USER REGISTRATION
export const registration = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existUser = await User.findOne({ email });
    if (existUser) {
      return res.status(400).json({ message: "User already exist" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Enter valid Email" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Enter Strong Password" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashPassword });

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // change to true in production
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json(user);
  } catch (error) {
    console.log("registration error", error);
    return res.status(500).json({ message: `registration error: ${error.message}` });
  }
};

// 🧩 USER LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User is not Found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json(user);
  } catch (error) {
    console.log("login error", error);
    return res.status(500).json({ message: `Login error: ${error.message}` });
  }
};

// 🧩 LOGOUT
export const logOut = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.log("logOut error", error);
    return res.status(500).json({ message: `Logout error: ${error.message}` });
  }
};

// 🧩 GOOGLE LOGIN
export const googleLogin = async (req, res) => {
  try {
    const { name, email } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ name, email });
    }

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json(user);
  } catch (error) {
    console.log("googleLogin error", error);
    return res.status(500).json({ message: `googleLogin error: ${error.message}` });
  }
};

// 🧩 ADMIN LOGIN (FIXED)
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check from environment variables
    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      // ✅ Generate token with role info
      const token = jwt.sign({ email, role: "admin" }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      res.cookie("token", token, {
        httpOnly: true,
        secure: false, // change in production
        sameSite: "Lax",
        maxAge: 1 * 24 * 60 * 60 * 1000,
      });

      return res.status(200).json({ message: "Admin Login Successful", token });
    }

    return res.status(400).json({ message: "Invalid credentials" });
  } catch (error) {
    console.log("AdminLogin error", error);
    return res.status(500).json({ message: `AdminLogin error: ${error.message}` });
  }
};











// import User from "../model/userModel.js";
// import validator from "validator"
// import bcrypt from "bcryptjs"
// import { genToken} from "../config/token.js";



// export const registration = async (req,res) => {
//   try {
//     const {name , email, password} = req.body;
//     const existUser = await User.findOne({email})
//     if(existUser){
//         return res.status(400).json({message:"User already exist"})
//     }
//     if(!validator.isEmail(email)){
//          return res.status(400).json({message:"Enter valid Email"})
//     }
//     if(password.length < 8){
//         return res.status(400).json({message:"Enter Strong Password"})
//     }
//     let hashPassword = await bcrypt.hash(password,10)

//     const user = await User.create({name,email,password:hashPassword})
//     let token = await genToken(user._id)
//     res.cookie("token",token,{
//         httpOnly:true,
//         secure:false,
//         sameSite: "Strict",
//         maxAge: 7 * 24 * 60 * 60 * 1000
//     })
//     return res.status(201).json(user)
//   } catch (error) {
//     console.log("registration error")
//     return res.status(500).json({message:`registration error ${error}`})
//   }
    
// }


// export const login = async (req,res) => {
//     try {
//         let {email,password} = req.body;
//         let user = await User.findOne({email}) 
//         if(!user){
//             return res.status(404).json({message:"User is not Found"})
//         }
//         let isMatch = await bcrypt.compare(password,user.password)
//         if(!isMatch){
//             return res.status(400).json({message:"Incorrect password"})
//         }
//         let token = await genToken(user._id)
//         res.cookie("token",token,{
//         httpOnly:true,
//         secure:false,
//         sameSite: "Strict",
//         maxAge: 7 * 24 * 60 * 60 * 1000
//     })
//     return res.status(201).json(user)

//     } catch (error) {
//          console.log("login error")
//     return res.status(500).json({message:`Login error ${error}`})
        
//     }
    
// }
// export const logOut = async (req,res) => {
// try {
//     res.clearCookie("token")
//     return res.status(200).json({message:"logOut successful"})
// } catch (error) {
//     console.log("logOut error")
//     return res.status(500).json({message:`LogOut error ${error}`})
// }
    
// }


// export const googleLogin = async (req,res) => {
//     try {
//         let {name , email} = req.body;
//          let user = await User.findOne({email}) 
//         if(!user){
//           user = await User.create({
//             name,email
//         })
//         }
       
//         let token = await genToken(user._id)
//         res.cookie("token",token,{
//         httpOnly:true,
//         secure:false,
//         sameSite: "Strict",
//         maxAge: 7 * 24 * 60 * 60 * 1000
//     })
//     return res.status(200).json(user)

//     } catch (error) {
//          console.log("googleLogin error")
//     return res.status(500).json({message:`googleLogin error ${error}`})
//     }
    
// }


// export const adminLogin = async (req,res) => {
//     try {
//         let {email , password} = req.body
//         if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
//         let token = await genToken1(email)
//         res.cookie("token",token,{
//         httpOnly:true,
//         secure:false,
//         sameSite: "Strict",
//         maxAge: 1 * 24 * 60 * 60 * 1000
//     })
//     return res.status(200).json(token)
//         }
//         return res.status(400).json({message:"Invaild creadintials"})

//     } catch (error) {
//         console.log("AdminLogin error")
//     return res.status(500).json({message:`AdminLogin error ${error}`})
        
//     }
    
// }

