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
      {
        isStartup?(
          <>
            <h1>Welcome, Startup {userDataCookie.data?.name}</h1>
            <h1>Here are the details on your funding status:</h1>
            <h1>Funding Amount Requested: {data?.total}</h1>
            <h1>Funding Amount Approved: {data?.Completed}</h1>
            <h1>Funding Amount Still Pending Action: {data?.Pending}</h1>
          </>
        ) : (
          <>
            <h1>Welcome, Investor {userDataCookie.data?.name}</h1>
            <h1>Here are the details on your investments:</h1>
            <h1>Total Funding Provided: {data?.Completed}</h1>
            <h1>Pending Funding Requests Amount: {data?.Pending}</h1>
          </>
        )
      }
    </>
  );
};
  
  export default FundingStatsCard;