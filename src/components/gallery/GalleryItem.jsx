import React from 'react';
import { GalleryItemtStyle } from './style';
import { Link, useNavigate } from 'react-router-dom';

const GalleryItem = ({ item }) => {
    const { id, title, sub, price, imgurl } = item;
    const navigate = useNavigate();

    const goToDetail = () => {
        navigate(`/gallery/${id}`, { state: item });
    };

    return (
        <GalleryItemtStyle>
            <img src={imgurl} alt="" />
            <li>{title}</li>
            <li>{sub}</li>
            <li>{price}</li>
            <button onClick={goToDetail}>구매하기</button>
        </GalleryItemtStyle>
    );
};

export default GalleryItem;
