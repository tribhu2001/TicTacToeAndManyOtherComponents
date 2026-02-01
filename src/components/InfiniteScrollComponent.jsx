import React, { useEffect, useState } from 'react'

const InfiniteScroll = () => {
    const [data, setData] = useState(new Array(20).fill(null));
    const [loading, setLoading] = useState(false);


    const fetchMoreData = () => {
        let newData = Array(15).fill(null);
        setData([...data, ...newData]);
        setLoading(false);
    }

    useEffect(() => {
        fetchMoreData();
    }, [loading])

    useEffect(()=>{
        window.addEventListener("scroll", debounce(handleScroll, 500));
        return ()=>{
            window.removeEventListener("scroll", debounce(handleScroll, 500));

        }
    },[])

    const handleScroll = () => {
        if (document.body.scrollHeight - 300 < window.scrollY + window.innerHeight) {
            setLoading(true);
        }
    }

    const debounce = (cb, delay) => {
        let timer;
        return function (...args) {
            if (timer) {
                clearTimeout(timer);
            }
            timer = setTimeout(() => {
                cb(...args);
            }, delay)
        }

    }

    window.addEventListener("scroll", debounce(handleScroll, 500));

    return (
        <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', alignItems: 'center' }}>
                {data.map((_, idx) => {
                    return <div>{"This is component " + (idx + 1)}</div>
                })}
                {loading && <div>Loading Content...</div>}
            </div>
        </>
    )
}

export default InfiniteScroll
