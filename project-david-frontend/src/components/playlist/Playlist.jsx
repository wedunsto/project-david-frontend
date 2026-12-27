import Cover from "../Cover";

export default function Playlist({ item, onOpen }) {
    const { title, audioPlaylistId, playlistId, count, artists, thumbnails } = item;
    const artist = artists?.map(a => a.name).join(', ');
    const subtitle = audioPlaylistId
        ? [artist, item.type || 'Album'].filter(Boolean).join(' · ')
        : count == null ? 'Playlist' : count + (Number(count) === 1 ? ' song' : ' songs');

    return (
        <button className="media-row" onClick={() => onOpen({ title, id: audioPlaylistId || playlistId })}>
            <Cover thumbnails={thumbnails} />
            <span className="metadata"><strong>{title}</strong><small>{subtitle}</small></span>
            <span className="arrow" aria-hidden="true">→</span>
        </button>
    );
}
