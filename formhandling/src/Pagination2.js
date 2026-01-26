import React, { useState } from 'react'
import useFetch2 from './useFetch2';

const Pagination2 = () => {
    const [currPage, setCurrPage] = useState(1);
    const { data: mydata } = useFetch2("https://jsonplaceholder.typicode.com/posts")
    const itemPerpage = Math.ceil(mydata)
    return (
        <div>

        </div>
    )
}

export default Pagination2
