import { getPlaylist } from '../../core/services/youtube-music/youtube-music';
import MediaList from '../youtube-music/MediaList';

async function loadTracks(id) {
    const playlist = await getPlaylist(id);
    return playlist.tracks;
}

export default function SongsList({ playlistId, playback }) {
    return <MediaList key={playlistId} load={loadTracks} id={playlistId} label="tracks" playback={playback} />;
}
