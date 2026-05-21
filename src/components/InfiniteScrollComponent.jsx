import React, { useEffect, useState, useRef } from "react";

const InfiniteScrollComponent = () => {
  const [data, setData] = useState(new Array(20).fill(null));
  const [isLoading, setIsLoading] = useState(false);
  const loadingRef = useRef(false);

  function fetchMoreData() {
    if (loadingRef.current) return;
    if (
      document.documentElement.scrollHeight - 200 <
      window.scrollY + window.innerHeight
    ) {
      loadingRef.current = true;
      setIsLoading(true);
      setTimeout(() => {
        const newData = new Array(15).fill(null);
        setData((prev) => [...prev, ...newData]);
        loadingRef.current = false;
        setIsLoading(false);
      }, 1500);
    }
  }

  let throttledFetch = (cb, delay)=>{
    let prev = 0;
    return function(...args){
      let curr = Date.now();
      if(curr-prev>delay){
        cb.apply(this, args);
      }
    }
  }

  useEffect(() => {
    window.addEventListener("scroll", throttledFetch(fetchMoreData, 200));
    return () => {
      window.removeEventListener("scroll", throttledFetch(fetchMoreData, 200));
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
      }}
    >
      {data.map((_, idx) => (
        <div key={idx}>This is component {idx + 1}</div>
      ))}
      {isLoading && <p>Loading...</p>}
    </div>
  );
};

export default InfiniteScrollComponent;
