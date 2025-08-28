import styled from 'styled-components';
//공통
export const Container = styled.main`
    width: 100%;

    .inner {
        padding: 120px;
    }
    h2 {
        font-size: 50px;
        font-weight: 900;
    }
`;
export const HomeStyled = styled.article`
    background-color: #f5f5f7;
    .inner {
        padding: 120px;
    }
    h2 {
        font-size: 48px;
        font-weight: 700;
        color: #6e6e73;
        padding-bottom: 80px;
        span {
            font-size: 48px;
            font-weight: 700;
            color: black;
        }
    }
    h2:nth-of-type(2) {
        font-size: 28px;
        font-weight: 700;
        color: #6e6e73;
        padding-bottom: 22px;
        span {
            font-size: 28px;
            font-weight: 700;
            color: black;
        }
    }
`;
