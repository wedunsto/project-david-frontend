import Cover from "../Cover";

import playIcon from '../../assets/play.svg';
import pauseIcon from '../../assets/pause.svg';

export default function Song({ item, playback }) {
    const { title, artists, thumbnails, videoId } = item;
    const { pending, playing, toggle } = playback;
    const isPlaying = !!videoId && playing === videoId;
    return (
        <div className="media-row">
            <Cover thumbnails={thumbnails} />
            <span className="metadata">
                <strong>{title}</strong>
                <small>{artists?.map(a => a.name).join(', ') || 'Unknown artist'}</small>
            </span>
            <button className="play" aria-label={(isPlaying ? 'Pause ' : 'Play ') + title} disabled={!videoId || !!pending}
                onClick={() => toggle(videoId)}>
                {pending && pending === videoId ? '…' : <img src={isPlaying ? pauseIcon : playIcon} alt="" />}
            </button>
        </div>
    );
}
