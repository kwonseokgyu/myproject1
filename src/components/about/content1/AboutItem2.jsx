import React from 'react';
import { AboutItemStyled2 } from './style';

const AboutItem = ({ useEffect }) => {
    useEffect;
    return (
        <AboutItemStyled2>
            <div className="con2">
                <p>
                    Apple 아이폰은 첨단 A시리즈 칩과 신경망 엔진을 통해
                    <br /> 뛰어난 성능과 인공지능 기능을 제공합니다.
                    <br />
                    <br /> 5G 초고속 통신과 Super Retina OLED 디스플레이로 선명하고 <br />
                    빠른 경험을 선사하며, TrueDepth 카메라와 Face ID로 <br />
                    보안과 편리함을 강화했습니다. <br />
                    <br /> 또한, 배터리 효율과 무선 충전, 방수 기능으로 일상 사용에 최적화되었고,
                    <br />
                    엄격한 개인정보 보호와 생태계 통합으로
                    <br /> 안전하고 매끄러운 사용자 경험을 완성합니다.
                </p>
                <img src="./image/iphone3d.png" alt="" />
            </div>
        </AboutItemStyled2>
    );
};

export default AboutItem;
