import styled from 'styled-components';
export const GalleryVisualStyle = styled.div`
    width: 100%;
    height: 350px;
    background-image: url('./image/banner.jpg');
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    display: flex;
    justify-content: center;
    align-items: center;

    backdrop-filter: brightness(0.8) blur(4px);
    -webkit-backdrop-filter: brightness(0.8) blur(4px);
    flex-direction: column;
    h2 {
        color: white;
        font-size: 42px;
        font-weight: 600;
        text-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    }
    h3 {
        color: white;
        font-size: 26 px;
        color: gainsboro;
        font-weight: 600;
        text-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    }
`;

export const GalleryInputStyle = styled.form`
    p {
        display: flex;
        gap: 12px;
        align-items: center;

        input[type='text'] {
            width: 250px;
            padding: 10px 14px;
            border: 2px solid #ccc;
            border-radius: 12px;
            font-size: 16px;
            color: #1c1c1e;
            background-color: #f9f9f9;
            outline: none;
        }

        button {
            padding: 10px 20px;
            background-color: #007aff;
            color: white;
            font-size: 16px;
            border: none;
            border-radius: 12px;
            font-weight: 500;
            cursor: pointer;

            &:hover {
                background-color: rgb(2, 81, 170);
            }
        }
    }
`;

export const GalleryListStyle = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
    padding: 40px;
    justify-items: center;
`;

export const GalleryItemtStyle = styled.ul`
    list-style: none;
    background: #fff;
    border-radius: 30px;
    padding: 20px;
    width: 300px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    text-align: center;
    color: #000;

    &:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    }

    img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        border-radius: 20px;
        margin-bottom: 15px;
        box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
    }

    li {
        font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', 'Segoe UI', sans-serif;
        margin-bottom: 8px;
        font-size: 16px;
        font-weight: 500;
        line-height: 1.4;
    }

    li:first-of-type {
        font-size: 20px;
        font-weight: 600;
        color: #111;
    }

    li:last-of-type {
        font-size: 17px;
        font-weight: bold;
        color: #0071e3;
    }
    button {
        padding: 10px 20px;
        background-color: #007aff;
        color: white;
        font-size: 16px;
        border: none;
        border-radius: 12px;
        font-weight: 500;
        cursor: pointer;

        &:hover {
            background-color: rgb(2, 81, 170);
        }
    }
`;
export const GalleryDetailtStyle = styled.div`
    max-width: 600px;
    margin: 40px auto;
    padding: 20px;
    background: #f5f5f7; /* 아주 연한 그레이, Apple 느낌 */
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    text-align: center;

    color: #1d1d1f;

    h2 {
        font-size: 35px;
        font-weight: 600;
        margin-bottom: 12px;
    }

    p {
        font-size: 26px;
        font-weight: 600;

        color: #3c3c4399;
        margin-bottom: 20px;
    }

    img {
        width: 100%;
        max-height: 400px;
        object-fit: contain;
        border-radius: 12px;
        margin-bottom: 24px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        background: white;
        transition: 0.2s linear;
        &:hover {
            transform: scale(1.03);
        }
    }
    button {
        padding: 10px 20px;
        background-color: #007aff;
        color: white;
        font-size: 16px;
        border: none;
        border-radius: 12px;
        font-weight: 500;
        cursor: pointer;

        &:hover {
            background-color: rgb(2, 81, 170);
        }
    }
`;
