import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { authDataContext } from "./authContext";

export const userDataContext = createContext();

function UserContext({ children }) {
  const [userData, setUserData] = useState(null);
  const { serverUrl } = useContext(authDataContext);

  const getCurrentUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setUserData(null);
        return;
      }

     const res = await axios.get(`${serverUrl}/api/user/getcurrentuser`, {
  withCredentials: true, // ✅ allows browser to send cookie
});

      

      // ✅ Adjust based on your backend response structure
      if (res.data?.user) {
        setUserData(res.data.user);
      } else {
        setUserData(res.data);
      }

      console.log("✅ Current User:", res.data.user || res.data);
    } catch (error) {
      console.error("❌ Error fetching current user:", error);
      setUserData(null);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []); // ✅ Run once on mount

  const value = { userData, setUserData, getCurrentUser };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
