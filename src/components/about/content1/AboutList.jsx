import { AboutListStyled } from './style';
import AboutItem from './AboutItem';
import AboutItem2 from './AboutItem2';

const AboutList = ({ useEffect }) => {
    useEffect;
    return (
        <AboutListStyled>
            <div className="inner">
                <div className="textbox">
                    <h2>Apple 2030</h2>
                    <h3>
                        우리 제품만큼이나 <br /> 혁신적인 계획
                    </h3>
                </div>
                <AboutItem useEffect={useEffect} />
                <AboutItem2 useEffect={useEffect} />
            </div>
        </AboutListStyled>
    );
};

export default AboutList;
