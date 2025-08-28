import styled from 'styled-components';
//공통

export const BoardTablestyled = styled.div`
    background-color: #ffffff;
    border-radius: 16px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    padding: 20px;

    table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0 12px;

        thead tr {
            background: transparent;
            color: #999;
            font-weight: 600;
            text-align: left;
            font-size: 14px;
        }

        tbody tr {
            background-color: #f9f9f9;
            border-radius: 12px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
            transition: background-color 0.2s ease;
        }

        tbody tr:hover {
            background-color: #f1f1f1;
        }

        td,
        th {
            padding: 12px 16px;
        }

        td:first-child,
        th:first-child {
            border-top-left-radius: 12px;
            border-bottom-left-radius: 12px;
        }

        td:last-child,
        th:last-child {
            border-top-right-radius: 12px;
            border-bottom-right-radius: 12px;
        }
    }
`;

export const BoardTrstyled = styled.tr`
    background-color: #f9f9f9;
    transition: background-color 0.2s ease;

    &:hover {
        background-color: #f1f1f1;
    }

    td {
        color: #222222;
        padding: 12px 16px;
        font-size: 14px;
    }
`;

export const PagenationStyled = styled.div`
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-bottom: 30px;

    button {
        padding: 8px 16px;
        border: none;
        border-radius: 12px;
        background-color: #f2f2f2;
        color: #333;
        font-size: 15px;
        font-weight: 500;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
        transition: all 0.2s ease;
        cursor: pointer;

        &:hover {
            background-color: #e5e5e5;
        }
    }
`;
