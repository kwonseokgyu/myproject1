import React from 'react';
import { Container } from './style';
import GalleryVisual from '../components/gallery/GalleryVisual';
import GalleryList from '../components/gallery/GalleryList';

import { useState } from 'react';
import data from '../assets/api/shopapi';
import GalleryInput from '../components/gallery/GalleryInput';

const Gallery = () => {
    const [text, setText] = useState('');
    const onSearch = () => {
        setText(text);
    };

    return (
        <Container>
            <GalleryVisual />
            <div className="inner">
                <GalleryInput onSearch={onSearch} />
                <GalleryList data={data} />
            </div>
        </Container>
    );
};

export default Gallery;
