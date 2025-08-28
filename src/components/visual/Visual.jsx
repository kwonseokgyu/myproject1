// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import './styles.css';

// import required modules
import { Pagination } from 'swiper/modules';
import { VisualStyled } from './style';
import data from '../../assets/api/slids.data';

const Visual = () => {
    return (
        <VisualStyled>
            <Swiper
                slidesPerView={4}
                spaceBetween={30}
                pagination={{
                    clickable: true,
                }}
                modules={[Pagination]}
                className="mySwiper"
            >
                {data.map((item) => (
                    <SwiperSlide key={item.id}>
                        <img src={item.imgurl} alt={item.title} />
                        <div className="textbox">
                            <h2>{item.title}</h2>
                            <h3>{item.sub}</h3>
                            <p>{item.price}</p>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </VisualStyled>
    );
};

export default Visual;
