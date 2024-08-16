"use client";
import React from 'react';
import { DashboardContainer, Card, Title } from './DashboardStyles';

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
      <Card>
        <Title>Card 3</Title>
        <p>This is the content for the third card.</p>
      </Card>
      <Card>
        <Title>Card 4</Title>
        <p>This is the content for the fourth card.</p>
      </Card>
    </DashboardContainer>
  );
};

export default Dashboard;