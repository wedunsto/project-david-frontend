import { getRecommendations } from '../../core/services/youtube-music/youtube-music';
import MediaList from '../youtube-music/MediaList';

async function mixedFeed() {
    const sections = await getRecommendations();
    const songs = [], albums = [], playlists = [];
    for (const { contents } of sections) {
        for (const item of contents) {
            // Songs can also carry a radio playlist ID.
            if (item.videoId) songs.push(item);
            else if (item.audioPlaylistId) albums.push(item);
            else if (item.playlistId) playlists.push(item);
        }
    }
    const length = Math.max(songs.length, albums.length, playlists.length);
    return Array.from({ length }, (_, i) => [songs[i], albums[i], playlists[i]]).flat().filter(Boolean);
}

export default function ForYou({ playback, onOpen }) {
    return <MediaList load={mixedFeed} label="recommendations" playback={playback} onOpen={onOpen} />;
}
