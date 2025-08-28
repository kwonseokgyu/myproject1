import styled from 'styled-components';
export const HeaderStyle = styled.header`
    width: 100%;
    height: 150px;
    background-color: #f8f8f8;
    display: flex;
    justify-content: center;

    img {
        width: 50px;
        height: 50px;
        object-fit: contain;
        position: absolute;
        top: -15px;
        left: 30px;
    }
`;

export const NavStyle = styled.nav`
    ul {
        display: flex;
        width: 400px;
        justify-content: space-between;
        position: absolute;
        top: 0%;
        left: 80%;

        li {
            font-size: 18px;
            font-weight: 600;
            color: #1c1c1e;
            :hover {
                color: #007aff;
            }
        }
    }
`;

export const FooterStyle = styled.footer`
    background-color: #f8f8f8;
    border-top: 1px solid #d6d6d6;
    padding: 30px 20px;
    font-family: 'SF Pro Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
        Ubuntu, Cantarell, 'Helvetica Neue', sans-serif;
    color: #6e6e73;
    font-size: 14px;
    text-align: center;

    .inner {
        max-width: 960px;
        margin: 0 auto;
    }

    a {
        color: #6e6e73;
        text-decoration: none;
        margin: 0 10px;
        cursor: pointer;
        transition: color 0.3s ease;

        &:hover {
            color: #000;
        }
    }
`;

export const InnerStyle = styled.div``;
