import styled from 'styled-components';

export const DashboardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr); 
  grid-template-rows: repeat(2, 1fr);  
  gap: 20px;
  width: 100vw;   
  height: 100vh; 
  padding: 20px;
  box-sizing: border-box; 

  @media (max-width: 600px) {
    grid-template-columns: 1fr; 
    grid-template-rows: repeat(4, 1fr); 
  }
`;

export const Card = styled.div`
  background: #f4f4f4;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
`;

export const Title = styled.h2`
  margin-top: 0;
  font-size: 2.5em; 
  color: #333;
  text-align: center;
  line-height: 1.2;
  margin-bottom: 20px; 
`;
