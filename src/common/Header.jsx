import Nav from './Nav';
import { HeaderStyle, InnerStyle } from './style';
import { Link } from 'react-router-dom';
const Header = () => {
    return (
        <HeaderStyle>
            <InnerStyle className="inner">
                <h1>
                    <Link to="/">
                        <img src="/image/Logo.svg.png" alt="" />
                    </Link>
                </h1>
                <Nav />
            </InnerStyle>
        </HeaderStyle>
    );
};

export default Header;
