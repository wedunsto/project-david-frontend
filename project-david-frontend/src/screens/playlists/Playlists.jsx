import { getPlaylists } from '../../core/services/youtube-music/youtube-music';
import MediaList from '../youtube-music/MediaList';

export default function Playlists({ onOpen }) {
    return <MediaList load={getPlaylists} label="playlists" onOpen={onOpen} />;
}
