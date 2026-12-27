import "./YouTubeMusic.css"
import { useState } from "react";
import { useNavigate } from "react-router";
import NavigationIcon from "../../components/navigation-icon/NavigationIcon";
import Clock from "../../components/clock/Clock";
import ForYou from "../for-you/ForYou";
import Playlists from "../playlists/Playlists";

const YouTubeMusic = () => {
    const [selectedTab, setSelectedTab] = useState("For You");

    const YOUTUBEMUSIC_ICON = "src/assets/sound.svg";

    const navigate = useNavigate();

    return (
        <div className="page-layout">
            <div className="header">
                <div>
                    <img
                        className="header-icon"
                        src={YOUTUBEMUSIC_ICON}
                    />
                    <span>YouTube Music</span>
                </div>
                <Clock />
            </div>
            <div className="body">
                <div className="navigation-buttons">
                    <NavigationIcon
                        title="Home"
                        onClick={() => navigate("/")}/>
                    <NavigationIcon
                        title="For You"
                        selected={selectedTab === "For You"}
                        onClick={() => setSelectedTab("For You")}/>
                    <NavigationIcon
                        title="Playlists"
                        selected={selectedTab === "Playlists"}
                        onClick={() => setSelectedTab("Playlists")}/>
                </div>
                {
                    selectedTab == "For You" ?
                    <ForYou />
                    : selectedTab == "Playlists"?
                    <Playlists/>
                    :null
                }
            </div>
        </div>
    );
}

export default YouTubeMusic;