import { useState, useEffect } from "react";
import { getPlaylist } from "../../core/services/youtube-music/youtube-music";

const SongsList =({playlistId}) => {
    const [songs, setSongs] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        getPlaylist(playlistId)
        .then(setSongs)
        .catch(setError);
    }, []);

    if (error) return <p>Couldn't load playlist songs</p>
}