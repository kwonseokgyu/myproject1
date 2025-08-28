import styled from 'styled-components';

export const AboutItemVisual2 = styled.div`
    .inner {
        margin-top: 120px;
        display: flex;

        .swiper {
            width: 100%;
            height: 100%;
            padding: 20px 0;
        }

        .swiper-slide {
            background: white;
            border-radius: 20px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 446.66px;
            height: 157.17px;
            position: relative;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            &:nth-of-type(3) {
                background-image: url('./image/applecard.jfif');
                background-repeat: no-repeat;
                background-position: 75px 0px;
                background-size: contain;
            }
            .icon {
                margin: 20px 0;
            }
            &:first-of-type {
                background: linear-gradient(
                    to right,
                    #f8ab5e 0%,
                    #f36961 20%,
                    #a176c8 40%,
                    #759beb 60%,
                    #65beb3 80%,
                    #70db96 100%
                );
            }
            &:hover {
                transform: translateY(-8px);
                box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
            }
            .apple {
                font-size: 60px;
                margin-bottom: 15px;
                filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.3));
            }
            .icon1 {
                background-image: url('./image/iMac 24 inch.png');
                background-repeat: no-repeat;
                background-position: 25px 0px;
                background-size: contain;
            }
            h2 {
                font-weight: 600;
                font-size: 18px;
                line-height: 1.4;
                text-align: center;
            }
            h3 {
                font-weight: 600;
                font-size: 18px;
                line-height: 1.4;
                text-align: center;
                color: #2d2d2d;
            }
            strong {
                text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8), 0 0 5px rgba(255, 255, 255, 0.7);
                font-weight: 600;
                font-size: 18px;
                line-height: 1.4;
                text-align: center;
                color: #2d2d2d;
            }
            h2 span {
                font-weight: 700;
                color: #fff;
                text-shadow: 0 0 5px rgba(255, 255, 255, 0.7);
            }
            img {
                width: 200px;
                height: 150px;
                object-fit: contain;
            }
        }
    }
`;
// linear-gradient(to right, #f8ab5e 0, #f36961 20%, #a176c8 40%, #759beb 60%, #65beb3 80%, #70db96 100%);
