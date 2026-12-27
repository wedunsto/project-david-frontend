import Cover from "../Cover";

import playIcon from '../../assets/play.svg';

export default function Song({ item, playback }) {
    const { title, artists, thumbnails, videoId } = item;
    const { pending, play } = playback;
    return (
        <div className="media-row">
            <Cover thumbnails={thumbnails} />
            <span className="metadata">
                <strong>{title}</strong>
                <small>{artists?.map(a => a.name).join(', ') || 'Unknown artist'}</small>
            </span>
            <button className="play" aria-label={'Play ' + title} disabled={!videoId || !!pending}
                onClick={() => play(videoId)}>
                {pending && pending === videoId ? '…' : <img src={playIcon} alt="" />}
            </button>
        </div>
    );
}
