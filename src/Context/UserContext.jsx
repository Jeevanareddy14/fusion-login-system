import React, { createContext } from "react";
import { useState } from "react";

 export const UserContext=createContext();

 const UserProvider=({children})=>{
    const [user,setUser]=useState({
        name:"FusionAccess",
        logo:"./fusion.png"
    });
      return (
        <UserContext.Provider value={{user,setUser}}>
            {children}
        </UserContext.Provider>
      )
    
    
 }
  export default UserProvider;