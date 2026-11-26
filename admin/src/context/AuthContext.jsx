// frontend/src/context/AuthContext.jsx
import React, { createContext } from 'react';

export const authDataContext = createContext();

function AuthContext({ children }) {
  // Server URL - make sure this matches your backend PORT from .env
  const serverUrl = "http://localhost:5000";

  const value = { serverUrl };

  return (
    <authDataContext.Provider value={value}>
      {children}
    </authDataContext.Provider>
  );
}

export default AuthContext;



// import React, { createContext } from 'react'

// export const authDataContext = createContext()
// function AuthContext({children}) {
//     let serverUrl = "http://localhost:8000"

//     let value = {
//       serverUrl
//     }
//   return (
//     <div>
//         <authDataContext.Provider value={value}>
//             {children}
//         </authDataContext.Provider>
      
//     </div>
//   )
// }

// export default AuthContext
