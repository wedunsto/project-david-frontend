import './MyMusic.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Clock from '../../components/clock/Clock';
import Song from '../../components/song/Song';
import home from '../../assets/home.svg';
import next from '../../assets/next.svg';
import { getLocalSongs, getPlayerStatus, nextSong, playLocalSong, playSongs, togglePause } from '../../core/services/my-music/my-music';

function trackInfo(filename) {
    const name = filename.replace(/\.[^.]+$/, '');
    const split = name.indexOf(' - ');
    if (split < 1) return { filename, title: name };
    return {
        filename,
        title: name.slice(split + 3),
        artists: [{ name: name.slice(0, split) }],
    };
}

export default function MyMusic() {
    const [songs, setSongs] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const [current, setCurrent] = useState(null);
    const [pending, setPending] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let active = true;
        getLocalSongs().then(files => {
            if (active) setSongs(files.filter(file => !file.startsWith('.')).map(trackInfo));
        }).catch(() => {
            if (active) setSongs(false);
        });
        return () => { active = false; };
    }, [attempt]);

    // Pause polling during commands so stale responses cannot undo a tap.
    useEffect(() => {
        if (pending) return;
        let active = true;
        let timer;
        async function refresh() {
            try {
                const status = await getPlayerStatus();
                if (active) setCurrent(status);
            } catch {
                // Keep the last known state until the next poll.
            }
            if (active) timer = setTimeout(refresh, 2000);
        }
        refresh();
        return () => {
            active = false;
            clearTimeout(timer);
        };
    }, [pending]);

    async function control(key, command) {
        if (pending) return;
        setPending(key);
        setFailed(false);
        try {
            await command();
        } catch {
            setFailed(true);
        } finally {
            setPending(null);
        }
    }

    function toggle(index) {
        const { filename } = songs[index];
        control(filename, async () => {
            if (current?.filename === filename) {
                const { status } = await togglePause();
                setCurrent({ ...current, paused: status === 'paused' });
                return;
            }
            const queue = songs.slice(index).map(song => song.filename);
            if (queue.length > 1) await playSongs(queue);
            else await playLocalSong(filename);
            setCurrent({ filename, paused: false, hasNext: queue.length > 1 });
        });
    }

    const playback = { pending, playing: current?.paused ? null : current?.filename };
    return (
        <main className="my-music">
            <header>
                <Link to="/" aria-label="Home"><img src={home} alt="" /></Link>
                <svg viewBox="0 0 50 54" aria-hidden="true">
                    <path d="M5 22v10 M15 13v28 M25 4v46 M35 13v28 M45 22v10"
                        stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
                </svg>
                <h1>My Music</h1>
                {current?.hasNext && <button aria-label="Next song" disabled={!!pending}
                    onClick={() => control(true, nextSong)}><img src={next} alt="" /></button>}
                <Clock />
            </header>
            <section aria-label="Local songs">
                {songs === null && <p role="status">Loading songs…</p>}
                {songs === false && <button className="message" onClick={() => {
                    setSongs(null);
                    setAttempt(value => value + 1);
                }}>Couldn’t load songs. Tap to retry.</button>}
                {songs?.length === 0 && <p>No local songs found.</p>}
                {songs && songs.map((song, index) =>
                    <Song key={song.filename} item={song} trackNumber={index + 1}
                        playback={playback} onToggle={() => toggle(index)} />
                )}
            </section>
            {failed && <button className="message error" role="alert" onClick={() => setFailed(false)}>
                Playback failed. Tap to dismiss.
            </button>}
        </main>
    );
}
