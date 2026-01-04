import { useEffect, useState } from "react"


export function UseFetch(url) {

    const [data, setData] = useState(null)

    useEffect(()=> {
        const fetchData = async() => {
            const requst = await fetch(url);
            const response = await requst.json();
            setData(response)
        }
        fetchData()
    }, [])

  return  { data }

  
}

