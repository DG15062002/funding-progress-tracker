'use client';

import useSWR from 'swr';
import React from 'react';
import TableComponent from './dashboard/TableComponent';
import { UserEmbed } from './types/database';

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
    // Fetch the userdata
    const { data, error } = useSWR('/api/auth/userdata', fetcher);

    if (error) {
        return <div>Failed to load user data</div>;
    }

    if (!data) return <div>Loading userdata...</div>;

    const user = data as UserEmbed;

    console.log('loaded session data', user);

    return <></>;
}
