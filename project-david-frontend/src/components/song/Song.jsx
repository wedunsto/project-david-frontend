import Cover from "../Cover";

import playIcon from '../../assets/play.svg';
import pauseIcon from '../../assets/pause.svg';

export default function Song({ item, playback, onToggle, trackNumber }) {
    const { title, artists, thumbnails } = item;
    const { pending, playing } = playback;
    const id = item.filename ?? item.videoId;
    const isPlaying = !!id && playing === id;
    return (
        <div className="media-row">
            {trackNumber ? <span className="track-number">{String(trackNumber).padStart(2, "0")}</span> : <Cover thumbnails={thumbnails} />}
            <span className="metadata">
                <strong>{title}</strong>
                <small>{artists?.map(a => a.name).join(', ') || 'Unknown artist'}</small>
            </span>
            <button className="play" aria-label={(isPlaying ? 'Pause ' : 'Play ') + title} disabled={!id || !!pending}
                onClick={onToggle}>
                {pending && pending === id ? '…' : <img src={isPlaying ? pauseIcon : playIcon} alt="" />}
            </button>
        </div>
    );
}
