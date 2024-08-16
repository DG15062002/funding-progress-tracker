import React, { useEffect, useState } from 'react';
import { StyledTableWrapper,StyledTable, StyledTh, StyledTd } from './DashboardStyles';
import { MongoClient } from 'mongodb';
const TableComponent: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  
  useEffect(() => {
      // Fetch data from the server
      const fetchData = async () => {
          try {
              const response = await fetch('/api/dashboard'); // Adjust the endpoint as needed
              const result = await response.json();
              setData(result);
          } catch (error) {
              console.error('Error fetching data:', error);
          }
      };

      fetchData();
  }, []);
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
                            <StyledTd>{row.startup ? row.startup.email : 'N/A'}</StyledTd>
                            <StyledTd>{row.investor ? row.investor.email : 'N/A'}</StyledTd>
                            <StyledTd>{row.amount_requested !== undefined ? row.amount_requested : 'N/A'}</StyledTd>
                            <StyledTd>{row.status ? row.status : 'N/A'}</StyledTd>
                            <StyledTd>{row.description ? row.description : 'N/A'}</StyledTd>
                            <StyledTd>{row.request_date ? new Date(row.request_date).toLocaleDateString() : 'N/A'}</StyledTd>
                            <StyledTd>{row.deadline_date ? new Date(row.deadline_date).toLocaleDateString() : 'N/A'}</StyledTd>
                            <StyledTd>{row.investor_comments ? row.investor_comments : 'N/A'}</StyledTd>
                  </tr>
              ))}
          </tbody>
      </StyledTable>
  </StyledTableWrapper>
);
};

export default TableComponent;
