import React, { useEffect, useRef, useState } from 'react'
import '../App.css'

const AutoCompleteSearch = () => {

    const [results,setResults] = useState([]);
    const [input, setInput] = useState(null);
    const [cache, setCache] = useState({});
    const [showDropDown, setShowDropDown] = useState(false);
    const searchRef = useRef(null);

    const fetchData = async () => {
        if(cache[input]){
            console.log("cache");
            setResults(cache[input]);
            return;
        }
        const data = await fetch(`https://dummyjson.com/recipes/search?q=`+input)
        const dataJson = await data.json();
        setShowDropDown(true);
        setResults(dataJson.recipes);
        setCache((prev)=>({...prev,[input]: results})); //caching records in local storage
    }

    useEffect(()=>{
        const timer = setTimeout(fetchData,1000);
        document.addEventListener('mousedown',()=>{
            setShowDropDown(false);
        })
        return ()=>{
            document.removeEventListener('mousedown',()=>{
                setShowDropDown(false);
            });
            clearTimeout(timer);
        }
    },[input])

    return (
        <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column'}}>
            <h1>Auto Complete Search Bar</h1>
            <div ref={searchRef}>
                <div>
                    <input type='text' 
                    value={input} 
                    onChange={(e)=>setInput(e.target.value)} 
                    style={{width:"500px"}}
                    
                    />
                </div>
                {results.length>0 && showDropDown && <div className='results-container'>
                    {results.map((res)=>{
                        return <span className='result-item' key={res.id}>
                            {res.name}
                        </span>
                    })}
                </div>}
            </div>
            
        </div>
    )
}

export default AutoCompleteSearch
