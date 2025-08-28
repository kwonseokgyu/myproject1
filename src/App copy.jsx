import GlobalStyle from './assets/style/GlobalStyle';
import Layout from './common/Layout';
import About from './page/About';
import Board from './page/Board';
import Gallery from './page/Gallery';
import Home from './page/Home';
import Photo from './page/Photo';
import PhotoDetail from './page/PhotoDetail';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
const App = () => {
    return (
        <>
            <GlobalStyle />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />} />
                    <Route index element={<Home />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/photo">
                        <Route index element={<Photo />} />
                        <Route path=":photoID" element={<PhotoDetail />} />
                    </Route>
                    <Route path="/board" element={<Board />} />
                </Routes>
                {/* <Route path="*" element={<NotFiles />} /> */}
            </BrowserRouter>
        </>
    );
};

export default App;
