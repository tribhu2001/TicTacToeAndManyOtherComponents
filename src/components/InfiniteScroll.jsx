import React, { useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component'
import '../App.css'

const InfiniteScrollComponent = () => {
    const [dataSource, setDataSource] = useState(Array.from({length:20}));


    const fetchMoreData = () =>{
        setTimeout(()=>{
            let newData = Array.from({length:10})
            setDataSource([...dataSource,...newData]);
        },500)
    }

    return (
        <div className='InfintePage'>
            <InfiniteScroll dataLength={dataSource.length}
                next={fetchMoreData}
                hasMore={true}
                loader={<p>Loading...</p>}
            >
                {dataSource.map((item,index)=>{
                    return <div className='InfiniteComponent'>
                        This is Componenet {index+1}
                    </div>
                })}
            </InfiniteScroll>

        </div>
    )
}

export default InfiniteScrollComponent
