import './ContentButton.css';

const ContentButton = ({title, color}) => {
    const CONTENT_ICON = title == "YouTube Music"
    ? "src/assets/youtube.svg"
    : title == "My Music"
    ? "src/assets/music.svg"
    : title == "My Videos"
    ? "src/assets/videos.svg"
    : null;

    return(
        <button className={`content-button ${color}`}>
            <img
                src={CONTENT_ICON}
            />
            <span className="title">{title}</span>
        </button>
    );
}

export default ContentButton;