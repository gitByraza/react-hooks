import React, { useState, useEffect, useLayoutEffect, useRef } from "react";

function UseLayoutPractice() {
    const [toggle, setToggle] = useState(false);

    const effectBoxRef = useRef(null);
    const layoutBoxRef = useRef(null);

    // useEffect (UI ke baad)
    useEffect(() => {
        effectBoxRef.current.style.width = toggle ? "300px" : "100px";
    }, [toggle]);

    // useLayoutEffect (Paint se pehle)
    useLayoutEffect(() => {
        layoutBoxRef.current.style.width = toggle ? "300px" : "100px";
    }, [toggle]);

    return (
        <div style={{ padding: 20 }}>
            <button onClick={() => setToggle(!toggle)}>Toggle Size</button>

            <h3>useEffect Box (Flicker)</h3>
            <div
                ref={effectBoxRef}
                style={{
                    height: "80px",
                    width: "100px",
                    background: "tomato",
                    marginBottom: 20,
                    transition: "0.2s",
                }}
            />

            <h3>useLayoutEffect Box (No Flicker)</h3>
            <div
                ref={layoutBoxRef}
                style={{
                    height: "80px",
                    width: "100px",
                    background: "skyblue",
                    transition: "0.2s",
                }}
            />
        </div>
    );
}

export default UseLayoutPractice;