import React, { useEffect, useState, useRef } from "react";

const InfiniteScroll = () => {
  const [data, setData] = useState(new Array(20).fill(null));
  const [loading, setLoading] = useState(false);
  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          setLoading(true);

          setTimeout(() => {
            const newData = new Array(15).fill(null);
            setData((prev) => [...prev, ...newData]);
            setLoading(false);
          }, 2000);
        }
      },
      { threshold: 0.1 }
    );
    console.log(observer, observerTarget)
    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [loading]);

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
        <div
          key={idx}
          style={{
            padding: "20px",
            border: "1px solid #ccc",
            width: "80%",
            textAlign: "center",
          }}
        >
          This is component {idx + 1}
        </div>
      ))}

      {/* Intersection Observer target */}
      <div ref={observerTarget} style={{ padding: "20px" }}>
        {loading && <p>Loading more items...</p>}
        {!loading && data.length > 0 && <p>Scroll to load more</p>}
      </div>
    </div>
  );
};

export default InfiniteScroll;
