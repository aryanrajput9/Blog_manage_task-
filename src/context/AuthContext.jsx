import React, { createContext, useState } from 'react'


export const authContext = createContext()
function AuthContext({ children }) {
    const [allUserData, setAllUserData] = useState()
    return (
        <authContext.Provider value={{ allUserData, setAllUserData }}>
            {children}
        </authContext.Provider>
    )
}

export default AuthContext
