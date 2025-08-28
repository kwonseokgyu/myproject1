import React from 'react';
import { BoardTrstyled } from './style';

const BoardTr = ({ item }) => {
    const { id, title, date } = item;
    return (
        <BoardTrstyled>
            <td>{id}</td>
            <td>{title}</td>
            <td>{date}</td>
        </BoardTrstyled>
    );
};

export default BoardTr;
