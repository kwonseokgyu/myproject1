import React from 'react';
import BoardTr from './BoardTr';
import { BoardTablestyled } from './style';

const BoardTable = ({ data }) => {
    return (
        <BoardTablestyled>
            <table>
                <colgroup>
                    <col className="id" />
                    <col className="title" />
                    <col className="table" />
                </colgroup>
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>타이틀</th>
                        <th>날짜</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <BoardTr key={item.id} item={item} />
                    ))}
                </tbody>
            </table>
        </BoardTablestyled>
    );
};

export default BoardTable;
