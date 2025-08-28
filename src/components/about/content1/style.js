import styled from 'styled-components';

export const AboutVisualStyled = styled.div`
    width: 100%;
    height: 540px;
    background-image: url('./image/aboutvisual.jpg');
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
`;

export const AboutListStyled = styled.article`
    .inner {
        margin-top: 120px;
        max-width: 1200px;
        margin-left: auto;
        margin-right: auto;
        padding: 0 20px;
    }
    .textbox {
        h2 {
            font-size: 28px;
            font-weight: 600;
            text-align: center;
            margin-top: 30px;
            color: #111111;
            opacity: 0;

            text-transform: uppercase;
            transition: opacity 0.7s linear;
        }
        h3 {
            font-size: 72px;
            font-weight: 700;
            text-align: center;
            color: #222222;
            opacity: 0;
            margin: 10px 0 40px 0;
            transition: opacity 1.3s ease 0.6s;
            line-height: 1.1;
        }
        h2.on,
        h3.on {
            opacity: 1;
        }
    }
`;

export const AboutItemStyled = styled.div`
    display: flex;
    flex-wrap: nowrap;
    align-items: flex-start;
    max-width: 1000px;
    margin: 0 auto;
    padding: 60px 20px;

    .ceobox {
        opacity: 0;
        transition: opacity 1.3s ease 1.2s;
        font-size: 16px;
        color: #888888;
        line-height: 1.5;
        flex: 1;
        font-weight: 400;
    }
    .ceobox.on {
        opacity: 1;
    }
    img {
        width: 320px;
        height: 320px;
        object-fit: contain;
        margin-right: 40px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease;
    }
    img:hover {
        transform: scale(1.03);
    }
    h2 {
        font-size: 38px;
        font-weight: 700;
        color: #111111;
        padding-left: 40px;
        margin-bottom: 12px;

        span {
            display: block;
            font-size: 28px;
            font-weight: 400;
            color: #666666;
            margin-top: 6px;
        }
    }
    .textedbox {
        opacity: 0;
        transition: opacity 1.3s ease-in 1.8s;
        background-image: url('./image/Logo.png');
        background-repeat: no-repeat;
        background-position: 170px, 0;
        background-size: contain;

        p {
            font-size: 18px;
            font-weight: 500;
            color: rgb(34, 34, 34);
            line-height: 1.8;
            max-width: 600px;
        }
    }
    .textedbox.on {
        opacity: 1;
    }
`;

export const AboutItemStyled2 = styled.div`
    .con2 {
        margin-top: 25px;
        display: flex;
        flex: 1;
        justify-content: flex-end;
        img {
            width: 500px;
            height: auto;
            opacity: 0;
        }
        img.on {
            opacity: 1;
            transition: opacity 1.4s ease-in 2.5s;
        }
        p {
            padding-top: 80px;
            font-size: 18px;
            font-weight: 500;
            color: #333333;
            line-height: 1.8;
            max-width: 600px;
            opacity: 0;
        }
        p.on {
            opacity: 1;
            transition: opacity 1.4s ease-in 3.5s;
        }
    }
`;
