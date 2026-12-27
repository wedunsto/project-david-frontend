import { Link } from 'react-router';
import './ContentButton.css';

const ContentButton = ({ title, color, icon, to }) => {
    

    return (
        <Link
            to={to}
            className={`content-button ${color}`}
            draggable={false}>
            <img src={icon} alt="" draggable={false} />
            <span className="title">
                {title}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12H21M12 3L21 12 12 21" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
            </span>
        </Link>
    );
}

export default ContentButton;
