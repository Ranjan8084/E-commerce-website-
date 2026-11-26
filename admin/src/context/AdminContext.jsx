import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { authDataContext } from "./AuthContext";

// ✅ Context create
export const adminDataContext = createContext();

function AdminContext({ children }) {
  const [adminData, setAdminData] = useState(null);
  const { serverUrl } = useContext(authDataContext);

  // ✅ Admin data fetch function
  const getAdmin = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/getadmin`, {
        withCredentials: true,
      });

      setAdminData(result.data);
      console.log("✅ Admin Data Fetched:", result.data);
    } catch (error) {
      setAdminData(null);
      console.error("❌ Admin Fetch Error:", error.response?.data || error.message);
    }
  };

  // ✅ On mount fetch admin info
  useEffect(() => {
    getAdmin();
  }, []);

  // ✅ Context value
  const value = {
    adminData,
    setAdminData,
    getAdmin,
  };

  return (
    <adminDataContext.Provider value={value}>
      {children}
    </adminDataContext.Provider>
  );
}

export default AdminContext;









// import React, { createContext, useContext, useEffect, useState } from 'react'
// import { authDataContext } from './AuthContext'
// import axios from 'axios'

// export const adminDataContext = createContext()
// function AdminContext({children}) {
//     let [adminData,setAdminData] = useState(null)
//     let {serverUrl} = useContext(authDataContext)


//     const getAdmin = async () => {
//       try {
//            let result = await axios.get(serverUrl + "/api/user/getadmin",{withCredentials:true})

//       setAdminData(result.data)
//       console.log(result.data)
//       } catch (error) {
//         setAdminData(null)
//         console.log(error)
//       }
//     }

//     useEffect(()=>{
//      getAdmin()
//     },[])


//     let value = {
// adminData,setAdminData,getAdmin
//     }
//   return (
//     <div>
// <adminDataContext.Provider value={value}>
//     {children}
// </adminDataContext.Provider>
      
//     </div>
//   )
// }

// export default AdminContext