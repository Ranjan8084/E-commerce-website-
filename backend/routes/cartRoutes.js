// ✅ backend/routes/cartRoutes.js
import express from 'express';
import isAuth from '../middleware/isAuth.js';
import { addToCart, getUserCart, updateCart } from '../controller/cartController.js';

const cartRoutes = express.Router();

// ✅ POST method for fetching user cart (matches frontend)
cartRoutes.post('/get', isAuth, getUserCart);

// ✅ POST for adding new items
cartRoutes.post('/add', isAuth, addToCart);

// ✅ POST for updating existing cart items
cartRoutes.post('/update', isAuth, updateCart);

export default cartRoutes;







// import isAuth from '../middleware/isAuth.js'
// import { addToCart, getUserCart, UpdateCart } from '../controller/cartController.js'
// const cartRoutes = express.Router()

// cartRoutes.post('/get',isAuth,getUserCart)
// cartRoutes.post('/add',isAuth,addToCart)
// cartRoutes.post('/update',isAuth,UpdateCart)


// export default cartRoutes