'use client';
import React from 'react';
import DashboardLayout from './layout';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const DashboardPage = () => {
    // Fetch the userdata
    const userDataCookie = useSWR('/api/auth/userdata', fetcher);

    if (userDataCookie.error) {
        return <div>Failed to load user data</div>;
    } else {
        console.log(userDataCookie.data);
    }

    return <DashboardLayout />;
};

export default DashboardPage;
