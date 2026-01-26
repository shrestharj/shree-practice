import React, { useEffect, useState } from 'react'

const useFetch2 = (url) => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch(url)
            .then((res) => res.json())
            .then((mydata) => setData(mydata))
    }, [url])
    return { data }
}

export default useFetch2
