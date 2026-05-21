import React, { useState, useEffect } from 'react';

const CountdownProgressBar = () => {
    const [count, setCount] = useState(10);
    useEffect(()=>{
        const timer = setInterval(()=>{
            if(count>0){
                setCount(prev=>prev-1);
            }
            else{
                setCount(10);
            }
        }, 1000)

        return ()=>{clearInterval(timer)};
    }, [count])
    return(
        <div style={{display: 'flex', width: '400px', height: '20px', justifyContent: 'center', alignItems: 'center', justifySelf: 'center', backgroundColor
        : 'grey', border: '1px solid grey', borderRadius: '10px', overflow: 'hidden'}}>
            <span style={{position: 'absolute', zIndex: '2'}}>
                {(count*10)+'%'}
            </span>
            <div style={{transform: `ScaleX(${count/10})`, transformOrigin: 'left',width: '100%', height: '100%', backgroundColor: 'green'}}/>
        </div>
    )
  
};

export default CountdownProgressBar;