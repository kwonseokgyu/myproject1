import React from 'react';
import { useLocation } from 'react-router-dom';
import { GalleryDetailtStyle } from './style';

const GalleryDetail = () => {
    const location = useLocation();
    const item = location.state;

    if (!item) {
        return <div>상품 정보가 없습니다.</div>;
    }

    return (
        <GalleryDetailtStyle>
            <h2>{item.title}</h2>
            <p>{item.sub}</p>
            <img src={item.imgurl} alt={item.title} />
            <p>가격: {item.price}</p>
            <button>구매하기</button>
        </GalleryDetailtStyle>
    );
};

export default GalleryDetail;
