import React from 'react';
import { GalleryListStyle } from './style';
import GalleryItem from './GalleryItem';

const GalleryList = ({ data }) => {
    return (
        <GalleryListStyle>
            {data.map((item) => (
                <GalleryItem key={item.id} item={item} />
            ))}
        </GalleryListStyle>
    );
};

export default GalleryList;
