import styled from 'styled-components';

export const VisualmenuStyled = styled.ul`
    display: flex;
    width: 1200px;
    justify-content: space-between;

    li {
        color: #1d1d1d;
        text-align: center;
        padding-bottom: 62px;
        img {
            width: 120px;
            height: 78px;
            object-fit: cover;
        }
    }
`;
export const VisualStyled = styled.div`
    .swiper {
        width: 100%;
        height: 100%;
        padding: 20px 0;
        background-color: #f5f5f7;
    }

    .swiper-slide {
        background: white;
        border-radius: 20px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
        transition: transform 0.3s ease, box-shadow 0.3s ease;

        &:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }

        .textbox {
            position: absolute;
            top: 5px;
            left: 20px;
            color: #1d1d1f;
            text-align: left;

            h2 {
                font-size: 22px;
                font-weight: 600;
                margin-bottom: 4px;
                padding: 0;
            }

            h3 {
                font-size: 16px;
                font-weight: 500;
                margin-bottom: 4px;
                color: #6e6e73;
            }

            p {
                font-size: 14px;
                color: #86868b;
            }
        }
    }

    .swiper-slide img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        border-radius: 20px;
    }
`;
