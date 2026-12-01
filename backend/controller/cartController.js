// backend/controller/cartController.js
import User from "../model/userModel.js"; // ✅ Correct path

// 🛒 Add to Cart
export const addToCart = async (req, res) => {
  try {
    const { itemId, size } = req.body;

    if (!itemId || !size) {
      return res.status(400).json({ message: "Item ID and size are required" });
    }

    const userData = await User.findById(req.userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    // Initialize cartData if missing
    let cartData = userData.cartData || {};

    // Add or update quantity
    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }

    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

    // Update user cart
    await User.findByIdAndUpdate(req.userId, { cartData });

    return res.status(201).json({ message: "Added to cart successfully" });
  } catch (error) {
    console.error("addToCart error:", error);
    return res.status(500).json({ message: "Internal server error in addToCart" });
  }
};

// 🛍️ Update Cart
export const updateCart = async (req, res) => {
  try {
    const { itemId, size, quantity } = req.body;

    if (!itemId || !size) {
      return res.status(400).json({ message: "Item ID and size are required" });
    }

    const userData = await User.findById(req.userId);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    let cartData = userData.cartData || {};

    // If item or size doesn't exist, return error
    if (!cartData[itemId] || !cartData[itemId][size]) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    // If quantity <= 0, remove that item size
    if (quantity <= 0) {
      delete cartData[itemId][size];
      if (Object.keys(cartData[itemId]).length === 0) {
        delete cartData[itemId];
      }
    } else {
      cartData[itemId][size] = quantity;
    }

    await User.findByIdAndUpdate(req.userId, { cartData });

    return res.status(200).json({ message: "Cart updated successfully" });
  } catch (error) {
    console.error("updateCart error:", error);
    return res.status(500).json({ message: "Internal server error in updateCart" });
  }
};

// 🧾 Get User Cart
export const getUserCart = async (req, res) => {
  try {
    const userData = await User.findById(req.userId);

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const cartData = userData.cartData || {};

    return res.status(200).json({ cartData });
  } catch (error) {
    console.error("getUserCart error:", error);
    return res.status(500).json({ message: "Internal server error in getUserCart" });
  }
};
