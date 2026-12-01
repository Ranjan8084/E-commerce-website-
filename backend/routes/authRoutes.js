import express from "express";
import {
  adminLogin,
  googleLogin,
  login,
  logOut,
  registration,
} from "../controller/authController.js";

// Create a new router instance
const authRoutes = express.Router();

// ✅ User registration route
authRoutes.post("/registration", registration);

// ✅ Normal user login route
authRoutes.post("/login", login);

// ✅ Logout route
authRoutes.get("/logout", logOut);

// ✅ Google login route
authRoutes.post("/googlelogin", googleLogin);

// ✅ Admin login route
authRoutes.post("/adminlogin", adminLogin);

// Export the router so it can be used in server.js
export default authRoutes;







// import express from "express"
// import { adminLogin, googleLogin, login, logOut, registration } from "../controller/authController.js"

// const authRoutes = express.Router()

// authRoutes.post("/registration",registration)
// authRoutes.post("/login",login)
// authRoutes.get("/logout",logOut)
// authRoutes.post("/googlelogin",googleLogin)
// authRoutes.post("/adminlogin",adminLogin)




// export default authRoutes