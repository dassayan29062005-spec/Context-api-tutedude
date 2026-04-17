import React from "react";
import { useState } from "react";
import Usercont from "./usercont";

const User=({children})=>{
    const [u,setu]=React.useState(null)
    return(
        <Usercont.Provider value={{u,setu}}>
            {children}
        </Usercont.Provider>
    )
}
    

export default User