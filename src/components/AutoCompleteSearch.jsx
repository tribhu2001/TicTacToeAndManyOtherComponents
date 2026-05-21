import React, { useEffect, useState, useCallback } from 'react'
import '../App.css';

const AutoCompleteSearch = () => {

    const [results, setResults] = useState([]);
    const [input, setInput] = useState('');
    const [cache, setCache] = useState({});
    const [activeIndex, setActiveIndex] = useState(0);
    const [showDropDown, setShowDropDown] = useState(false);

    const fetchData = useCallback(async () => {
        if (cache[input]) {
            console.log("cache", cache);
            setResults(cache[input]);
            return;
        }
        if (!input.trim()) {
            return;
        }
        const data = await fetch(`https://dummyjson.com/recipes/search?q=` + input);
        const dataJson = await data.json();
        setShowDropDown(true);
        setResults(dataJson.recipes);
        setCache((prev) => ({ ...prev, [input]: dataJson.recipes })); //caching records in local storage
    }, [input]);

    // Handles escape, downarrow and uparrow
    function handleKeyDown(event) {
        if (event.key === 'Escape') {
            setShowDropDown(false);
        }
        if (event.key === 'ArrowDown') {
            if (activeIndex < results.length - 1) {
                setActiveIndex(prev => prev + 1)
            }
            else {
                setActiveIndex(0);
            }

        }
        if (event.key === 'ArrowUp') {
            if (activeIndex > 0) {
                setActiveIndex(prev => prev - 1);
            }
            else {
                setActiveIndex(results.length - 1);
            }
        }
        if (event.key === 'Enter') {
            setInput(results[activeIndex].name)
        }
    }

    useEffect(() => {
        const timer = setTimeout(fetchData, 1000);
        return () => {
            clearTimeout(timer);
        }
    }, [input, fetchData])

    return (
        <div style={{ alignItems: 'center', display: 'flex', flexDirection: 'column' }}>
            <h1>Auto Complete Search Bar</h1>
            <div>
                <div>
                    <input type='text'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        style={{ width: "500px" }}
                        onKeyDown={handleKeyDown}
                        onBlur={() => setShowDropDown(false)}
                        onFocus={() => setShowDropDown(true)}
                    />
                </div>
                {results.length > 0 && showDropDown && input && <div className='results-container'>
                    {results.map((res, idx) => {
                        return <span className='result-item' key={res.id} style={idx == activeIndex ? { backgroundColor: 'gray' } : { backgroundColor: 'inherit' }}>
                            {res.name}
                        </span>
                    })}
                </div>}
            </div>

        </div>
    )
}

export default AutoCompleteSearch;