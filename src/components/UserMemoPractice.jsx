import React, { useState, useMemo } from 'react'

function UserMemoPractice() {
    const [number, setNumber] = useState(0);
    const [dark, setDark] = useState(false);

    const memoCalculation = useMemo(() => {
        expensiveFunction(number)
    }, [number])

    //const calculation = expensiveFunction(number);
    const cssStyle = {
        backgrondColor: dark ? "black" : "white",
        color: dark ? "white" : "black"
    }
    return (
        <div style={cssStyle}>
            <input
                onChange={(e) => setNumber(e.target.valueAsNumber)}
                type='number'
                value={number}
            />
            <h2>calculation : {memoCalculation}</h2>
            <button onClick={() => setDark(!dark)}>Toggle</button>
        </div>
    )
}
function expensiveFunction(num) {
    console.log("loop started!")
    for (let index = 0; index < 10000000; index++) {

    }
    return num
}

export default UserMemoPractice;