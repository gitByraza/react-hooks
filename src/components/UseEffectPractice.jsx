import React, { useEffect, useState } from 'react'

function UseEffectPractice() {
    // const [counter, setCounter] = useState(0);
    // const [otherCount, setOtherCount] = useState(0);

    // useEffect(() => {
    //     document.title = `${otherCount} time render`;
    // }, [otherCount])

    const [time, setTime] = useState(0);
    useEffect(() => {
        const timer = setTimeout(() => {
            setTime(time + 1)
        }, 1000);

        return()=>{
            clearInterval(timer);
        }
    })
    return (
        <div>
            {/* <h1>{counter} times</h1>
            <button onClick={() => setCounter(counter + 1)}>Increase</button>
            <h1>{otherCount} times</h1>
            <button onClick={() => setOtherCount(otherCount + 5)}>Increase by 5</button> */}

            <h3>{time} in seconds!</h3>
        </div>
    )
}

export default UseEffectPractice;
