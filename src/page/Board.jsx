import React, { useState } from 'react';

import useAxios from 'axios-hooks';
import BoardTable from '../components/board/BoardTable';
import { Container } from './style';
import Pagenation from '../components/board/Pagenation';
import BoardVisual from '../components/board/BoardVisual';

const Board = () => {
    const url = `https://gist.githubusercontent.com/kwonseokgyu/804f2ced3a0453035b66c8ee4b79345f/raw/d22b3b34145e2ea83302e224999ddaf40f284d3d/gistfile1.txt`;
    const [{ data, loading, error }] = useAxios(url);
    const [currentPage, setCurrentPage] = useState(1);

    const postsPerPage = 10;

    const onCurrent = (page) => {
        setCurrentPage(page);
    };

    if (loading) return <div>로딩 중입니다...</div>;
    if (error) return <div>오류가 발생했습니다: {error.message}</div>;

    const postList = data || [];

    const totalPage = Math.ceil(postList.length / postsPerPage);

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = postList.slice(indexOfFirstPost, indexOfLastPost);

    return (
        <Container>
            <div className="inner">
                <BoardVisual />
                <BoardTable
                    data={currentPosts}
                    pageNumber={totalPage}
                    onCurrent={onCurrent}
                    currentPage={currentPage}
                />
            </div>
            <Pagenation totalPage={totalPage} onCurrent={onCurrent} currentPage={currentPage} />
        </Container>
    );
};

export default Board;
