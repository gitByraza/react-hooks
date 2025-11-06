import React, { useState } from 'react';
export const UseStatePractice = () => {
    // const [counter, setCounter] = useState(0);
    // const [name, setName] = useState('')
    // function increaseCounter() {
    //   setCounter(counter + 1);
    // }

    // both state in one object
    const [details, setDetails] = useState({ counter: 0, name: "" })

    function increaseCounter() {
        setDetails((prev) => ({
            ...prev,
            counter: prev.counter + 1,
        }))
    }
    return (
        <div>
        {/* <input type="text" onChange={e => setName(e.target.value)} />
        <br /><br /><br />      
        <h1>{name} has clicked {counter} times</h1>
        <button onClick={increaseCounter}>Increase</button> */}

            <input type="text" onChange={e => setDetails({ ...details, name: e.target.value })} />
            <h1>{details.name} has clicked {details.counter} times</h1>
            <button onClick={increaseCounter}>Increase</button>

        </div>
    );
}
export default UseStatePractice;
