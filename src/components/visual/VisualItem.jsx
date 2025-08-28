import React from 'react';

const VisualItem = ({ item }) => {
    const { imgurl, title } = item;
    return (
        <li style={{ cursor: 'pointer' }}>
            <img src={imgurl} alt="" />
            <h3>{title}</h3>
        </li>
    );
};

export default VisualItem;
