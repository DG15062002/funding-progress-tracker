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
    color: #000;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    transition:
        transform 0.2s,
        box-shadow 0.2s;

    &:hover {
        transform: scale(1.02);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    }
`;

export const TableCard = styled(Card)`
    background: #e6ffe6; /* Light green background for table card */
    padding: 30px;
    display: flex;
    flex-direction: column;
    overflow-x: auto;
    overflow-y: auto;
`;

export const Title = styled.h2`
    margin-top: 0;
    font-size: 2.5em;
    color: #333;
    text-align: center;
    line-height: 1.2;
    margin-bottom: 20px;
`;

export const StyledTableWrapper = styled.div`
    width: 100%;
    height: 100%;
    overflow-x: auto;
    overflow-y: auto;
    display: block;
`;

export const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;
    border: 2px solid #4caf50;
`;

export const StyledTh = styled.th`
    padding: 12px;
    background-color: #4caf50;
    border: 1px solid #ddd;
    color: black;
    text-align: center;
    font-weight: bold;
    cursor: pointer; /* Indicate that the element is interactive */
    transition:
        background-color 0.3s,
        color 0.3s; /* Smooth transition for hover effect */

    &:hover {
        background-color: #45a049; /* Darker green for hover effect */
        color: #fff; /* Change text color if needed */
    }
`;

export const StyledTd = styled.td`
    padding: 10px;
    border: 1px solid #4caf50;
    text-align: center;
    color: #333;
`;
