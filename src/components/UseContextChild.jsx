import React, { useContext } from 'react'
import { LoginContext } from '../context/LoginContextProvider'
const UseContextChild = () => {
    const data = useContext(LoginContext)
    console.log(data.name)
    return (
        <div>
            <h1>
                Data from app component <br />
                Username: {data.name} <br />
                enc password: {data.password}
            </h1>
        </div>
    )
}

export default UseContextChild