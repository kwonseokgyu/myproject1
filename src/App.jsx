import GlobalStyle from './assets/style/GlobalStyle';
import Layout from './common/Layout';
import GalleryDetail from './components/gallery/GalleryDetail';
import About from './page/About';
import Board from './page/Board';
import Gallery from './page/Gallery';
import Home from './page/Home';

import { Routes, Route, HashRouter } from 'react-router-dom';

const App = () => {
    return (
        <>
            <GlobalStyle />
            <HashRouter>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="about" element={<About />} />
                        <Route path="gallery" element={<Gallery />} />
                        <Route path="gallery/:GalleryDetailID" element={<GalleryDetail />} />
                        <Route path="board" element={<Board />} />
                    </Route>
                </Routes>
            </HashRouter>
        </>
    );
};

export default App;
