import React, { useEffect } from 'react';
import AboutVisual from '../components/about/content1/AboutVisual';
import AboutList from '../components/about/content1/AboutList';
import AboutVisual2 from '../components/about/content2/AboutVisual2';

const About = () => {
    useEffect(() => {
        const h2 = document.querySelector('h2');
        const h3 = document.querySelector('h3');
        const ceobox = document.querySelector('.ceobox');
        const textedbox = document.querySelector('.textedbox');
        const img = document.querySelector('.con2 img');
        const p = document.querySelector('.con2 p');
        const visual2 = document.querySelector('visual2');

        const onScroll = () => {
            const scrollY = window.scrollY;
            if (scrollY >= 100) h2?.classList.add('on');
            if (scrollY >= 120) h3?.classList.add('on');
            if (scrollY >= 160) ceobox?.classList.add('on');
            if (scrollY >= 160) textedbox?.classList.add('on');
            if (scrollY >= 190) img?.classList.add('on');
            if (scrollY >= 210) p?.classList.add('on');
            if (scrollY >= 250) visual2?.classList.add('on');
        };

        window.addEventListener('scroll', onScroll);

        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    return (
        <div>
            <AboutVisual />
            <AboutList useEffect={useEffect} />
            <AboutVisual2 useEffect={useEffect} />
        </div>
    );
};

export default About;
