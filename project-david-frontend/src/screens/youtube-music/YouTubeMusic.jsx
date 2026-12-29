import './YouTubeMusic.css';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import sound from '../../assets/sound.svg';
import NavigationIcon from '../../components/navigation-icon/NavigationIcon';
import Clock from '../../components/clock/Clock';
import ForYou from '../for-you/ForYou';
import Playlists from '../playlists/Playlists';
import SongsList from '../songs-list/SongsList';
import { getPlayerStatus, streamSong, togglePause } from '../../core/services/youtube-music/youtube-music';

const statusInterval = 2000;

export default function YouTubeMusic() {
    const [tab, setTab] = useState('For You');
    const [collection, setCollection] = useState(null);
    const [pending, setPending] = useState(null);
    // The one song loaded in the player, as reported by the backend: { videoId, paused }
    const [current, setCurrent] = useState(null);
    const [failed, setFailed] = useState(false);
    const changes = useRef(0);
    const navigate = useNavigate();
    const Feed = tab === 'For You' ? ForYou : Playlists;

    // Follow the player, which can change without a click (e.g. when a song ends)
    useEffect(() => {
        let active = true;
        async function refresh() {
            const before = changes.current;
            try {
                const status = await getPlayerStatus();
                // Drop answers that a click has made out of date
                if (active && before === changes.current) setCurrent(status);
            } catch {
                // Keep the last known state and try again on the next tick
            }
        }
        refresh();
        const timer = setInterval(refresh, statusInterval);
        return () => {
            active = false;
            clearInterval(timer);
        };
    }, []);

    function selectTab(name) {
        setTab(name);
        setCollection(null);
        setFailed(false);
    }

    // Starts a new song, or pauses/resumes the one already loaded
    async function toggle(videoId) {
        if (!videoId || pending) return;
        changes.current++;
        setPending(videoId);
        setFailed(false);
        try {
            if (current?.videoId === videoId) {
                await togglePause();
                // The pause worked, so a failed status check is not a playback failure
                setCurrent(await getPlayerStatus()
                    .catch(() => ({ videoId, paused: !current.paused })));
            } else {
                await streamSong(videoId);
                setCurrent({ videoId, paused: false });
            }
        } catch {
            setFailed(true);
        } finally {
            changes.current++;
            setPending(null);
        }
    }

    const playing = current && !current.paused ? current.videoId : null;
    const playback = { toggle, pending, playing };
    return (
        <main className="ytm">
            <nav aria-label="Music navigation">
                <NavigationIcon title="Home" onClick={() => navigate('/')} />
                {['For You', 'Playlists'].map(name =>
                    <NavigationIcon key={name} title={name} selected={tab === name}
                        onClick={() => selectTab(name)} />
                )}
            </nav>
            <header>
                {collection
                    ? <button aria-label="Back" onClick={() => selectTab(tab)}>←</button>
                    : <img src={sound} alt="" />}
                <h1>{collection?.title || (tab === 'For You' ? 'YouTube Music' : 'My Playlists')}</h1>
                <Clock />
            </header>
            {/* Retain the feed and its scroll position while browsing tracks. */}
            <section key={tab} hidden={!!collection} aria-label={tab}>
                <Feed onOpen={setCollection} playback={playback} />
            </section>
            {collection && <section aria-label="Tracks">
                <SongsList playlistId={collection.id} playback={playback} />
            </section>}
            {failed && <button className="stream-error" role="alert" onClick={() => setFailed(false)}>
                Playback failed. Tap to dismiss.
            </button>}
        </main>
    );
}
