import './ContentButton.css';

const ContentButton = ({ title, color, icon }) => {
    return (
        <button type="button" className={`content-button ${color}`}>
            <img src={icon} alt="" draggable={false} />
            <span className="title">
                {title}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12H21M12 3L21 12 12 21" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
            </span>
        </button>
    );
}

export default ContentButton;
