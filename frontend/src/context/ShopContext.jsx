import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { authDataContext } from "./authContext";
import { userDataContext } from "./UserContext";
import { toast } from "react-toastify";

export const shopDataContext = createContext();

function ShopContext({ children }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItem, setCartItem] = useState({});
  const [loading, setLoading] = useState(false);

  const { userData } = useContext(userDataContext);
  const { serverUrl } = useContext(authDataContext);

  const currency = "₹";
  const delivery_fee = 40;

  // ✅ 1. Fetch all products
  const getProducts = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/product/list`, {
        withCredentials: true,
      });
      setProducts(result.data);
    } catch (error) {
      console.log("Product Fetch Error:", error);
    }
  };

  // ✅ 2. Get User Cart (should use POST if your backend expects body)
  const getUserCart = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/cart/get`,
        {},
        { withCredentials: true }
      );
      setCartItem(result.data);
    } catch (error) {
      console.log("Cart Fetch Error:", error);
    }
  };

  // ✅ 3. Add item to cart
  const addtoCart = async (itemId, size) => {
    if (!size) {
      toast.warning("Select Product Size");
      return;
    }

    let cartData = structuredClone(cartItem);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = { [size]: 1 };
    }

    setCartItem(cartData);

    if (userData) {
      setLoading(true);
      try {
        const result = await axios.post(
          `${serverUrl}/api/cart/add`,
          { itemId, size },
          { withCredentials: true }
        );
        toast.success("Product added to cart!");
        console.log("Cart Add Response:", result.data);
      } catch (error) {
        console.log("Add to Cart Error:", error);
        toast.error("Failed to add to cart");
      } finally {
        setLoading(false);
      }
    }
  };

  // ✅ 4. Update item quantity
  const updateQuantity = async (itemId, size, quantity) => {
    const cartData = structuredClone(cartItem);
    cartData[itemId][size] = quantity;
    setCartItem(cartData);

    if (userData) {
      try {
        await axios.post(
          `${serverUrl}/api/cart/update`,
          { itemId, size, quantity },
          { withCredentials: true }
        );
      } catch (error) {
        console.log("Update Cart Error:", error);
      }
    }
  };

  // ✅ 5. Get total number of items
  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          totalCount += cartItem[items][item];
        }
      }
    }
    return totalCount;
  };

  // ✅ 6. Get total amount
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItem) {
      const itemInfo = products.find((product) => product._id === items);
      if (!itemInfo) continue;
      for (const size in cartItem[items]) {
        if (cartItem[items][size] > 0) {
          totalAmount += itemInfo.price * cartItem[items][size];
        }
      }
    }
    return totalAmount;
  };

  // ✅ 7. Load products and cart when page opens
  useEffect(() => {
    getProducts();
  }, []);

  useEffect(() => {
    if (userData) getUserCart();
  }, [userData]);

  // ✅ 8. Exported value
  const value = {
    products,
    currency,
    delivery_fee,
    getProducts,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItem,
    addtoCart,
    getCartCount,
    setCartItem,
    updateQuantity,
    getCartAmount,
    loading,
  };

  return (
    <shopDataContext.Provider value={value}>
      {children}
    </shopDataContext.Provider>
  );
}

export default ShopContext;








// import React, { createContext, useContext, useEffect, useState } from 'react'

// import axios from 'axios'
// import { authDataContext } from "./authContext";

// import { userDataContext } from './UserContext'
// import { toast } from 'react-toastify'

//  export const shopDataContext = createContext()
// function ShopContext({children}) {

//     let [products,setProducts] = useState([])
//     let [search,setSearch] = useState('')
//     let {userData} = useContext(userDataContext)
//     let [showSearch,setShowSearch] = useState(false)
//     let {serverUrl} = useContext(authDataContext)
//     let [cartItem, setCartItem] = useState({});
//       let [loading,setLoading] = useState(false)
//     let currency = '₹';
//     let delivery_fee = 40;

//     const getProducts = async () => {
//         try {
//             let result = await axios.get(serverUrl + "/api/product/list", { withCredentials: true });
//             console.log(result.data)
//             setProducts(result.data)
//         } catch (error) {
//             console.log(error)
//         }
        
//     }


//     const addtoCart = async (itemId , size) => {
//        if (!size) {
//       console.log("Select Product Size");
//       return;
//     }

//     let cartData = structuredClone(cartItem); // Clone the product

//     if (cartData[itemId]) {
//       if (cartData[itemId][size]) {
//         cartData[itemId][size] += 1;
//       } else {
//         cartData[itemId][size] = 1;
//       }
//     } else {
//       cartData[itemId] = {};
//       cartData[itemId][size] = 1;
//     }
  
//     setCartItem(cartData);
  

//     if (userData) {
//       setLoading(true)
//       try {
//       let result = await axios.post(serverUrl + "/api/cart/add" , {itemId,size} , {withCredentials: true})
//       console.log(result.data)
//       toast.success("Product Added")
//       setLoading(false)


       
//       }
//       catch (error) {
//         console.log(error)
//         setLoading(false)
//         toast.error("Add Cart Error")
       
//       }
     
//     } 
//     }


//     const getUserCart = async () => {
//       try {

// const result = await axios.get(serverUrl + '/api/cart/get', { withCredentials: true })

//       setCartItem(result.data)
//     } catch (error) {
//       console.log(error)
     


//     }
      
//     }
//     const updateQuantity = async (itemId , size , quantity) => {
//       let cartData = structuredClone(cartItem);
//     cartData[itemId][size] = quantity
//     setCartItem(cartData)

//     if (userData) {
//       try {
//         await axios.post(serverUrl + "/api/cart/update", { itemId, size, quantity }, { withCredentials: true })
//       } catch (error) {
//         console.log(error)
        
//       }
//     }
      
//     }
//      const getCartCount = () => {
//     let totalCount = 0;
//     for (const items in cartItem) {
//       for (const item in cartItem[items]) {
//         try {
//           if (cartItem[items][item] > 0) {
//             totalCount += cartItem[items][item]
//           }
//         } catch (error) {

//         }
//       }
//     }
//     return totalCount
//   }

//   const getCartAmount = () => {
//   let totalAmount = 0;
//     for (const items in cartItem) {
//       let itemInfo = products.find((product) => product._id === items);
//       for (const item in cartItem[items]) {
//         try {
//           if (cartItem[items][item] > 0) {
//             totalAmount += itemInfo.price * cartItem[items][item];
//           }
//         } catch (error) {

//         }
//       }
//     }
//     return totalAmount
    
//   }

//     useEffect(()=>{
//      getProducts()
//     },[])

//     useEffect(() => {
//     getUserCart()
//   },[])






//     let value = {
//       products, currency , delivery_fee,getProducts,search,setSearch,showSearch,setShowSearch,cartItem, addtoCart, getCartCount, setCartItem ,updateQuantity,getCartAmount,loading
//     }
//   return (
//     <div>
//     <shopDataContext.Provider value={value}>
//       {children}
//       </shopDataContext.Provider>
//     </div>
//   )
// }

// export default ShopContext
