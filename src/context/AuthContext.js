import { createContext, useContext, useState } from "react";
 const AuthContext = createContext(null);

 export const AuthProvider = ({children}) => {
    return (
        <AuthContext.Provider value = {{isAuthenticated, setisAuthenticated}}>
            {children}
        </AuthContext.Provider>
    )
 }
 export const useAuth = () => useAuth(AuthContext); 
