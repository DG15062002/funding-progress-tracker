'use client';

import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Home() {
    const { data, error } = useSWR('/api/dashboard', fetcher);

    if (error) return <div>Failed to load</div>;
    if (!data) return <div>Loading...</div>;

    console.log(data);
    
    return (
        <div>
            <h1>Data</h1>
            <ul>Data loaded successfully! Check console logs</ul>
        </div>
    );
}
