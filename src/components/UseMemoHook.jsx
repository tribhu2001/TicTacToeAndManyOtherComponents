import React, { useMemo, useState } from 'react'
import useCustomMemo from '../hooks/use-memo';

const UseMemoHook = () => {
    const [counter1, setCounter1] = useState(0);
    const [counter2, setCounter2] = useState(0);
    
    const squaredValue = ()=>{
        console.log("Expensive function");
        return counter1*counter1;
    }

    const memomisedSquareValue = useCustomMemo(squaredValue,[counter1]);

    return (
        <div style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
            <div>Count: {counter1}</div>
            <div>Squared Count: {memomisedSquareValue}</div>
            <button onClick={() => setCounter1(counter1 + 1)}>Increment</button>
            <div>Count2: {counter2}</div>
            <button onClick={() => setCounter2(counter2 + 1)}>Increment</button>
        </div>
    )
}

export default UseMemoHook
