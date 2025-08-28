import React from 'react';
import { NavStyle } from './style';
import { Link } from 'react-router-dom';
const Nav = () => {
    return (
        <NavStyle>
            <ul>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/gallery">Shop</Link>
                </li>

                <li>
                    <Link to="/board">Board</Link>
                </li>
            </ul>
        </NavStyle>
    );
};

export default Nav;
