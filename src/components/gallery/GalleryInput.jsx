import React, { useState } from 'react';
import { GalleryInputStyle } from './style';

const GalleryInput = ({ onSearch }) => {
    const [text, setText] = useState('');
    const [tags, setTags] = useState(['']);

    const changeInput = (e) => {
        setText(e.target.value);
    };

    const onSubmit = (e) => {
        e.preventDefault();
        onSearch(text);
    };

    const Alldel = () => {
        setText('');
        setTags([]);
    };

    return (
        <GalleryInputStyle onSubmit={onSubmit}>
            <p>
                <input type="text" placeholder="SEARCH" value={text} onChange={changeInput} />
                <button type="submit">검색</button>
            </p>

            <p>
                <i onClick={Alldel} style={{ cursor: 'pointer' }}></i>
                {tags.map((tag, idx) => (
                    <span key={idx} style={{ marginLeft: '5px' }}>
                        {tag}
                    </span>
                ))}
            </p>
        </GalleryInputStyle>
    );
};

export default GalleryInput;
