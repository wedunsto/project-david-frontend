import Clock from '../../components/clock/Clock';
import ContentButton from '../../components/content-button/ContentButton';
import './HomeScreen.css';

import soundIcon from '../../assets/sound.svg';
import youtubeIcon from '../../assets/youtube.svg';
import musicIcon from '../../assets/music.svg';
import videosIcon from '../../assets/videos.svg';

const HomeScreen = () => {
    return(
        <div className="homescreen">
            <div className="header">
                <div className="header-title">
                    <img
                        className="sound-icon"
                        src={soundIcon}
                        alt=""
                    />
                    <span>Project David</span>
                </div>
                <Clock />
            </div>
            <div className="navigation-buttons">
                <ContentButton
                    title="YouTube Music"
                    color="orange"
                    icon={youtubeIcon}
                    to="/youtube-music"
                />
                <ContentButton
                    title="My Music"
                    color="yellow"
                    icon={musicIcon}
                    to="/my-music"
                />
                <ContentButton
                    title="My Videos"
                    color="purple"
                    icon={videosIcon}
                    to="/my-video"
                />
            </div>
        </div>
    );
}

export default HomeScreen;