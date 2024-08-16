import React from 'react';
import { StyledTableWrapper,StyledTable, StyledTh, StyledTd } from './DashboardStyles';

const TableComponent: React.FC = () => {
  const data = [
    {
      id: 1,
      startupName: 'ABC',
      fundingRequested: '$50,000',
      status: 'Pending',
      description: 'Seed round',
      requestDate: '15th August 2024',
      deadline: '1st September 2024',
      comments: ''
    },
  ];

  return (
    <StyledTableWrapper>
        <StyledTable>
      <thead>
        <tr>
          <StyledTh>S.no</StyledTh>
          <StyledTh>Startup name</StyledTh>
          <StyledTh>Funding requested</StyledTh>
          <StyledTh>Status</StyledTh>
          <StyledTh>Description</StyledTh>
          <StyledTh>Request date</StyledTh>
          <StyledTh>Deadline</StyledTh>
          <StyledTh>Your comments</StyledTh>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            <StyledTd>{row.id}</StyledTd>
            <StyledTd>{row.startupName}</StyledTd>
            <StyledTd>{row.fundingRequested}</StyledTd>
            <StyledTd>{row.status}</StyledTd>
            <StyledTd>{row.description}</StyledTd>
            <StyledTd>{row.requestDate}</StyledTd>
            <StyledTd>{row.deadline}</StyledTd>
            <StyledTd>{row.comments}</StyledTd>
          </tr>
        ))}
      </tbody>
    </StyledTable>
    </StyledTableWrapper>
    
  );
};

export default TableComponent;
