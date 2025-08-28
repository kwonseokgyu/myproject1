import { VisualmenuStyled } from './style';
import VisualItem from './VisualItem';

const VisualMenu = ({ data = [] }) => {
    return (
        <VisualmenuStyled>
            {data.map((item) => (
                <VisualItem key={item.id} item={item} />
            ))}
        </VisualmenuStyled>
    );
};

export default VisualMenu;
