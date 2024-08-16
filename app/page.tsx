'use client';

import useSWR from 'swr';
import React from 'react';
import TableComponent from './dashboard/TableComponent'; 

const fetcher = (url: string) => fetch(url).then((res) => res.json());
const Page: React.FC = () => {
    return (
        <div>
            <h1>Dashboard</h1>
            <TableComponent />
        </div>
    );
};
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
