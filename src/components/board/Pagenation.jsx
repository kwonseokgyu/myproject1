import { PagenationStyled } from './style';

const Pagenation = ({ totalPage, onCurrent, currentPage }) => {
    const pages = Array.from({ length: totalPage }, (_, i) => i + 1);

    return (
        <PagenationStyled className="pagination">
            {pages.map((num) => (
                <button
                    key={num}
                    onClick={() => onCurrent(num)}
                    className={currentPage === num ? 'active' : ''}
                >
                    {num}
                </button>
            ))}
        </PagenationStyled>
    );
};

export default Pagenation;
