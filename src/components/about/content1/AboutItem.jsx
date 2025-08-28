import React from 'react';
import { AboutItemStyled } from './style';

const AboutItem = ({ useEffect }) => {
    useEffect;
    return (
        <AboutItemStyled>
            <div className="ceobox">
                <img src="./image/teamcook.png" alt="" />
                <h2>
                    Tim Cook <br />
                    <span>Chief Executive Officer</span>
                </h2>
            </div>
            <div className="textedbox">
                <p>
                    Apple은 인공지능, 공간 컴퓨팅, 그리고 건강을 위한 기술로 더 직관적이고 개인화된
                    미래를 만듭니다. <br />
                    <br /> 우리는 사람의 삶을 깊이 이해하고, 기술이 사람을 돕는 방식에 대해 <br />
                    끊임없이 고민합니다. <br /> <br />
                    프라이버시는 우리가 지켜야 할 기본이며, <br /> 그 믿음을 기반으로 한 혁신은
                    오늘도 계속됩니다. <br /> <br />
                    세상을 더 나은 방향으로 이끄는 변화, Apple은 그 한가운데에 있습니다.
                </p>
            </div>
        </AboutItemStyled>
    );
};

export default AboutItem;
