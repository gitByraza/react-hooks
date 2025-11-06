import React, { useState, useCallback } from "react";
import UseCallbackChild from "./UseCallbackChild";

function UseCallBackPractice() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    // ✅ useCallback will return the same function reference until `count` changes
    const handleClick = useCallback(() => {
        console.log("Button clicked", count);
    }, [count]);

    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increase Count</button>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type something..."
            />
            <UseCallbackChild onClick={handleClick} />
        </div>
    )
}

export default UseCallBackPractice

