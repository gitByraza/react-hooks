import React, { useState, createContext } from 'react'

export const LoginContext = createContext()
const LoginContextProvider = ({ children }) => {
    const [userDetails, setUserDetails] = useState({ name: "Shumayl", password: "q56q3$gtrt" })
    return (
        <LoginContext.Provider value={userDetails}>
            {children}
        </LoginContext.Provider>
    )
}

export default LoginContextProvider