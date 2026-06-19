import { useEffect, useState } from "react"

interface FetchState<T> {
    data?: T | null
    loading: boolean
    error?: string | null
}

export default function UseFetch<T>(url: string | null): FetchState<T> {

    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if(!url) return;
        fetch(url)
            .then(res => {
                if (!res.ok) throw new Error(`Error: ${res.status}`);
                return res.json() as Promise<T>
            })
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(error => {
                setError(error.message);
                setLoading(false);
            });
    }, [url]);

    return { data, loading, error }
}
