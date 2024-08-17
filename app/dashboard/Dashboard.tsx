'use client';
import React from 'react';
import { DashboardContainer, Card, TableCard, Title } from './DashboardStyles';
import TableComponent from './TableComponent';

const Dashboard: React.FC = () => {
    return (
        <DashboardContainer>
            <Card>
                <Title>Card 1</Title>
                <p>This is the content for the first card.</p>
            </Card>
            <Card>
                <Title>Card 2</Title>
                <p>This is the content for the second card.</p>
            </Card>
            <TableCard>
                <Title>Funding Request Feed</Title>
                <TableComponent />
            </TableCard>
            <Card>
                <Title>Card 4</Title>
                <p>This is the content for the fourth card.</p>
            </Card>
        </DashboardContainer>
    );
};

export default Dashboard;
