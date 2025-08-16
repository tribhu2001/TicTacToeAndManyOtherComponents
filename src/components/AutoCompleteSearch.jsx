import React, { useEffect, useState } from 'react'
import '../App.css'

const AutoCompleteSearch = () => {

    const [results,setResults] = useState([]);
    const [input, setInput] = useState("");
    const [cache, setCache] = useState({});

    const fetchData = async () => {
        if(cache[input]){
            console.log("cache");
            setResults(cache[input]);
            return;
        }
        const data = await fetch(`https://dummyjson.com/recipes/search?q=`+input)
        const dataJson = await data.json();
        //console.log(dataJson)
        setResults(dataJson.recipes)
        setCache((prev)=>({...prev,[input]: results})); //caching records in local storage
    }

    useEffect(()=>{
        const timer = setTimeout(fetchData,1000);

        return ()=>{
            clearTimeout(timer)
        }
    },[input])

    return (
        <div style={{alignItems: 'center', display: 'flex', flexDirection: 'column'}}>
            <h1>Auto Complete Search Bar</h1>
            <div>
                <input type='text' 
                value={input} 
                onChange={(e)=>setInput(e.target.value)} 
                style={{width:"500px"}}
                
                />
            </div>
            <div className='results-container'>
                {results.map((res,index)=>{
                    return <span className='result-item' key={res.id}>
                        {res.name}
                    </span>
                })}
            </div>
        </div>
    )
}

export default AutoCompleteSearch
