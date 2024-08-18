'use client';

import React, { useEffect, useState } from 'react';
import {
    StyledTableWrapper,
    StyledTable,
    StyledTh,
    StyledTd,
} from './DashboardStyles';
import { MongoClient } from 'mongodb';
import useSWR from 'swr';
import { UserEmbed } from '../types/database';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const TableComponent: React.FC = () => {
    // Fetch the userdata
    const userDataCookie = useSWR('/api/auth/userdata', fetcher);

    if (userDataCookie.error) {
        return <div>Failed to load user data</div>;
    } else {
        console.log(userDataCookie.data);
    }

    const { data, error } = useSWR(
        () => `/api/funding-requests/?email=${userDataCookie.data?.email ?? ''}`,
        fetcher
    );

    if (error) return <div>Failed to load funding requests</div>;
    if (!data) return <div>Loading...</div>;

    if (data.length === 0) {
        return <div>You have no funding data</div>;
    }

    return (
        <StyledTableWrapper>
            <StyledTable>
                <thead>
                    <tr>
                        <StyledTh>S. No</StyledTh>
                        <StyledTh>Startup Email</StyledTh>
                        <StyledTh>Investor Email</StyledTh>
                        <StyledTh>Amount Requested</StyledTh>
                        <StyledTh>Status</StyledTh>
                        <StyledTh>Description</StyledTh>
                        <StyledTh>Request Date</StyledTh>
                        <StyledTh>Deadline</StyledTh>
                        <StyledTh>Investor Comments</StyledTh>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row: any) => (
                        <tr key={row._id}>
                            <StyledTd>{row._id}</StyledTd>
                            <StyledTd>
                                {row.startup ? row.startup.email : 'N/A'}
                            </StyledTd>
                            <StyledTd>
                                {row.investor ? row.investor.email : 'N/A'}
                            </StyledTd>
                            <StyledTd>
                                {row.amount_requested !== undefined
                                    ? row.amount_requested
                                    : 'N/A'}
                            </StyledTd>
                            <StyledTd>
                                {row.status ? row.status : 'N/A'}
                            </StyledTd>
                            <StyledTd>
                                {row.description ? row.description : 'N/A'}
                            </StyledTd>
                            <StyledTd>
                                {row.request_date
                                    ? new Date(
                                          row.request_date,
                                      ).toLocaleDateString()
                                    : 'N/A'}
                            </StyledTd>
                            <StyledTd>
                                {row.deadline_date
                                    ? new Date(
                                          row.deadline_date,
                                      ).toLocaleDateString()
                                    : 'N/A'}
                            </StyledTd>
                            <StyledTd>
                                {row.investor_comments
                                    ? row.investor_comments
                                    : 'N/A'}
                            </StyledTd>
                        </tr>
                    ))}
                </tbody>
            </StyledTable>
        </StyledTableWrapper>
    );
};

export default TableComponent;
