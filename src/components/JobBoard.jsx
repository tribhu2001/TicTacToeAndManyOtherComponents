import React, { useEffect, useState } from 'react'

const JobBoard = () => {
    const [dataList, setDataList] = useState([]);
    const [start,setStart] = useState(0);

    const fetchData =async()=>{
        const jobIdsResponse = await fetch('https://hacker-news.firebaseio.com/v0/jobstories.json');
        const jobsIds = await jobIdsResponse.json();
        console.log("jobsIds", jobsIds);
        let res=[];
        for(let i=start;i<Math.min(start+6,jobsIds.length);i++){
            const jobIdData = await fetch(`https://hacker-news.firebaseio.com/v0/item/${jobsIds[i]}.json`);
            const jobIdDataJson = await jobIdData.json();
            console.log(jobIdDataJson)
            res.push(jobIdDataJson)
        }
        console.log(res);
        setDataList([...dataList,...res]);
        setStart(start+6);
    }

    useEffect(()=>{
        fetchData();

        return ()=>{
            setDataList([]);
        }
    },[])
    return (
        <div className='MainApp'>
            <h2 className="Heading">Hacker News Job Board</h2>
            <div className="Posting-list">
                {dataList.map(item=>{
                    return <div className='Job-Item'>
                            {item.title}
                        </div>
                })}
            </div>
            <div>
                <button onClick={()=>fetchData()}>Load More</button>
            </div>
        </div>
    )
}

export default JobBoard
