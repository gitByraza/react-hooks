import React, { useEffect, useRef, useState } from 'react'

function UseRefPractice() {
    // const [name, setName] = useState("");
    // const count = useRef(0);

    // useEffect(() => {
    //     count.current = count.current + 1;
    // })
    const inputFile = useRef();
    const handleClick=()=>{
        console.log(inputFile.current);
        inputFile.current.style.width = "300px";
    }
    return (
        <div>
            {/* <input type="text" onChange={(e) => setName(e.target.value)} />
            <h2>Name: {name}</h2>
            <h2>Renders: {count.current}</h2> */}

             <input type='text' ref={inputFile}/> <br />  
             <button onClick={handleClick}>click here</button>

        </div>
    )
}

export default UseRefPractice