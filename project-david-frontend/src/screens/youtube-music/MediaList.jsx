import { useEffect, useRef, useState } from 'react';
import Song from '../../components/song/Song';
import Playlist from '../../components/playlist/Playlist';

const batch = 30;

export default function MediaList({ load, id, label, playback, onOpen }) {
    const [items, setItems] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const [limit, setLimit] = useState(batch);
    const more = useRef(null);

    useEffect(() => {
        let active = true;
        load(id).then(result => {
            if (active) setItems(result);
        }).catch(() => {
            if (active) setItems(false);
        });
        return () => { active = false; };
    }, [load, id, attempt]);

    useEffect(() => {
        if (!more.current) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setLimit(n => n + batch);
        });
        observer.observe(more.current);
        return () => observer.disconnect();
    }, [items, limit]);

    if (items === null) return <p role="status">Loading {label}…</p>;
    if (!items) return <button className="retry" onClick={() => {
        setItems(null);
        setAttempt(n => n + 1);
    }}>Couldn’t load {label}. Tap to retry.</button>;
    if (!items.length) return <p>No {label} found.</p>;

    return <>
        {items.slice(0, limit).map((item, index) => {
            const key = [item.videoId || item.audioPlaylistId || item.playlistId, index].join('-');
            return item.videoId || !onOpen
                ? <Song key={key} item={item} playback={playback} />
                : <Playlist key={key} item={item} onOpen={onOpen} />;
        })}
        {limit < items.length && <button ref={more} className="retry"
            onClick={() => setLimit(n => n + batch)}>Load more</button>}
    </>;
}
