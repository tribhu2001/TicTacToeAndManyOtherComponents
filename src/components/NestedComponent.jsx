import React, { useState } from 'react'
const NestedComponent = ({data}) => {
    const [activeIndex, setActiveIndex] = useState(null);
    console.log(data);
    return (
        <div>
            {data.map((it,idx) => {
                return (<div style={{ marginLeft: '10px' }}>
                    <div onClick={()=>setActiveIndex(idx)}>- {it.name}</div>
                    {it?.childern?.length>0 && (activeIndex === idx) && <NestedComponent data={it.childern}/>}
                </div>
                )
            })}
        </div>
    )
}

export default NestedComponent
