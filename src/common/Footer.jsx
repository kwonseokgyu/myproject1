import React from 'react';
import { FooterStyle } from './style';

const Footer = () => {
    return (
        <FooterStyle>
            <div className="inner">
                <a href="#">회사 소개</a> |<a href="#">지원</a> |<a href="#">개인정보 처리방침</a> |
                <a href="#">이용 약관</a>
                <div style={{ marginTop: 10 }}>© 2025 Apple Inc. All rights reserved.</div>
            </div>
        </FooterStyle>
    );
};

export default Footer;
