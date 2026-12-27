import { useState, useEffect } from "react";
import { getPlaylists } from "../../core/services/youtube-music/youtube-music";

const Playlists = () => {
    const [playlists, setPlaylists] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        getPlaylists()
        .then(setPlaylists)
        .catch(setError);
    }, []);

    if (error) return <p>Couldn't load playlists</p>;

    return (
        <span>Temp header</span>
    );
}

export default Playlists;