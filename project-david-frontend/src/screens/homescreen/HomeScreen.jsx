import Clock from '../../components/clock/Clock';
import ContentButton from '../../components/content-button/ContentButton';
import './HomeScreen.css';

const SOUND_ICON = "src/assets/sound.svg";

const HomeScreen = () => {
    return(
        <div className="homescreen">
            <div className="header">
                <div className="header-title">
                    <img
                        className="sound-icon"
                        src={SOUND_ICON}
                    />
                    <span>Project David</span>
                </div>
                <Clock />
            </div>
            <div className="navigation-buttons">
                <ContentButton
                    title="YouTube Music"
                    color="orange"
                />
                <ContentButton
                    title="My Music"
                    color="yellow"
                />
                <ContentButton
                    title="My Videos"
                    color="purple"
                />
            </div>
        </div>
    );
}

export default HomeScreen;