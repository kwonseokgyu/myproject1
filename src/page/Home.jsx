import React from 'react';
import { HomeStyled } from './style';
import VisualMenu from '../components/visual/VisualMenu';
import data from '../assets/api/visualmenudata';
import Visual from '../components/visual/Visual';

const Home = () => {
    return (
        <HomeStyled>
            <div className="inner">
                <h2>
                    <span>스토어. </span>
                    좋아하는 Apple 제품을 <br />
                    구입하는 가장 좋은 방법.
                </h2>
                <VisualMenu data={data} />
                <h2>
                    <span>최신 제품.</span> 따끈따끈한 신제품 이야기
                </h2>
                <Visual />
            </div>
        </HomeStyled>
    );
};

export default Home;
