import "YouTubeMusic.css"
import NavigationIcon from "../../components/navigation-icon/NavigationIcon";

const YouTubeMusic = () => {
    return (
        <div className="page-layout">
            <div className="navigation-buttons">
                <NavigationIcon
                    title="Home"/>
                <NavigationIcon
                    title="For You"/>
                <NavigationIcon
                    title="Playlists"/>
            </div>
        </div>
    );
}

export default YouTubeMusic;