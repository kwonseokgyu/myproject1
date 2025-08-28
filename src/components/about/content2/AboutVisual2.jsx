// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './stylesd.css';
import { DiApple } from 'react-icons/di';
// import required modules
import { Pagination } from 'swiper/modules';
import { AboutItemVisual2 } from './style';
import { FaHouseLaptop } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';

const AboutVisual2 = ({ useEffect }) => {
    const navigate = useNavigate();
    const handclick = () => {
        navigate('/gallery');
    };
    useEffect;
    return (
        <AboutItemVisual2>
            <div className="inner">
                <Swiper
                    slidesPerView={3}
                    spaceBetween={30}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Pagination]}
                    className="mySwiper"
                >
                    <SwiperSlide className="visual2">
                        <div className="slidebox">
                            <div className="icon">
                                <DiApple className="apple" />
                                <h2>
                                    Apple로 <span>맞춤 구성</span>하고, Apple Watch를 <br />
                                    당신만의 스타일로.
                                </h2>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="icon1">
                            <FaHouseLaptop className="apple" />
                            <h3>Apple과 함께 해보세요</h3>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide onClick={handclick}>
                        <strong>Apple 구매하기</strong>
                    </SwiperSlide>
                </Swiper>
            </div>
        </AboutItemVisual2>
    );
};

export default AboutVisual2;
