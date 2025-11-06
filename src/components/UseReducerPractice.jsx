import React, { useReducer } from 'react'
const initialState = { count: 0 }
function UseReducerPractice() {
    const reducer = (state, action) => {
        switch (action.type) {
            case "increase":
                return { count: state.count + 1 };
            case "descrease":
                return { count: state.count - 1 }
            default:
                return state;
        }


    }
    const [state, dispatch] = useReducer(reducer, initialState)
    const increaseCount = () => {
        dispatch({ type: "increase" })
    }
    const decreaseCount = () => {
        dispatch({ type: "descrease" })
    }
    return (
        <div>
            <h2>Count: {state.count}</h2>
            <button onClick={increaseCount}>Increase</button>
            <button onClick={decreaseCount}>Decrease</button>
        </div>
    )
}

export default UseReducerPractice