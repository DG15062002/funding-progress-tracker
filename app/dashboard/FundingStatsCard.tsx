import React, { useEffect, useState } from 'react';

const fetcher = (url: string) => fetch(url).then((res) => res.json());
import useSWR from 'swr';
const FundingStatsCard: React.FC = () => {
    // Fetch the userdata
    const userDataCookie = useSWR('/api/auth/userdata', fetcher);

    if (userDataCookie.error) {
        return <div>Failed to load user data</div>;
    } else {
        console.log(userDataCookie.data);
    }

    const { data, error } = useSWR(
        `/api/funding-requests/?email=${userDataCookie.data?.email ?? ''}`,
        fetcher,
    );

    const isStartup = userDataCookie.data?.account_type === 'startup';

    return (
        <>
            {isStartup ? (
                <>
                    <h1>Welcome, Startup {userDataCookie.data?.name}</h1>
                    <h1>Here is your funding progress so far:</h1>
                    <h1>
                        Total funding Requested:{' '}
                        {data && data.total
                            ? `$ ${Math.ceil(data.total)}`
                            : 'None'}
                    </h1>
                    <h1>
                        Total funding Approved:{' '}
                        {data && data.Completed
                            ? `$ ${Math.ceil(data.Completed)}`
                            : 'None'}
                    </h1>
                    <h1>
                        Funding still waiting for Investor's decision:{' '}
                        {data && data.Pending
                            ? `$ ${Math.ceil(data.Pending)}`
                            : 'None'}
                    </h1>
                </>
            ) : (
                <>
                    <h1>Welcome, Investor {userDataCookie.data?.name}</h1>
                    <h1>Here are your investment details:</h1>
                    <h1>
                        Total Funding Provided:{' '}
                        {data && data.Completed
                            ? `$ ${Math.ceil(data.Completed)}`
                            : 'None'}
                    </h1>
                    <h1>
                        Funding still waiting for your decision:{' '}
                        {data && data.Pending
                            ? `$ ${Math.ceil(data.Pending)}`
                            : 'None'}
                    </h1>
                </>
            )}
        </>
    );
};

export default FundingStatsCard;
