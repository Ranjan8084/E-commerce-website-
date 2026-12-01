import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    // ✅ token from cookies
    const token = req.cookies?.token;

    if (!token) {
      return res.status(400).json({ message: "User does not have token" });
    }

    // ✅ verify token
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

    if (!verifyToken) {
      return res.status(400).json({ message: "Invalid token" });
    }

    // ✅ attach userId to request for later use
    req.userId = verifyToken.userId;
    next();
  } catch (error) {
    console.log("❌ isAuth error:", error.message);
    return res.status(500).json({ message: `isAuth error: ${error.message}` });
  }
};

export default isAuth;
