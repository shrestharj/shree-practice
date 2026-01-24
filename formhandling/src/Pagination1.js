import React, { useState } from 'react'
import useFetc1 from './useFetc1';

const Pagination1 = () => {

    const [currPage, setCurrPage] = useState(1);
    const { data: mydata } = useFetc1("https://jsonplaceholder.typicode.com/posts")
    const itemPerpage = 5;
    const totalPage = Math.ceil(mydata.length / itemPerpage);

    const firstInd = (currPage - 1) * itemPerpage;
    const lastind = firstInd + itemPerpage;

    const currentItem = mydata.slice(firstInd, lastind);

    console.log(firstInd, lastind);

    const handlePage = (abcd) => {
        setCurrPage(abcd)
    }
    return (

        <div>
            <h3>PAGINATION 1</h3>
            <ul>
                {currentItem?.map((item) => <>
                    <li>{item.title}</li>
                    <br /></>)}
            </ul>
            <button disabled={currPage == 1} onClick={() => setCurrPage(currPage - 1)}>Prev</button>
            {
                [...Array(totalPage)].map((item, index) =>
                    <button style={{ background: currPage == index + 1 ? "red" : "" }} onClick={() => handlePage(index + 1)}>{index + 1}</button>)
            }
            <button disabled={currPage == totalPage} onClick={() => setCurrPage(currPage + 1)}>Next</button>

        </div>
    )
}

export default Pagination1
