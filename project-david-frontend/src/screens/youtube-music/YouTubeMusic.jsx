import './YouTubeMusic.css';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import sound from '../../assets/sound.svg';
import NavigationIcon from '../../components/navigation-icon/NavigationIcon';
import Clock from '../../components/clock/Clock';
import ForYou from '../for-you/ForYou';
import Playlists from '../playlists/Playlists';
import SongsList from '../songs-list/SongsList';
import { streamSong } from '../../core/services/youtube-music/youtube-music';

export default function YouTubeMusic() {
    const [tab, setTab] = useState('For You');
    const [collection, setCollection] = useState(null);
    const [pending, setPending] = useState(null);
    const [failed, setFailed] = useState(false);
    const navigate = useNavigate();
    const Feed = tab === 'For You' ? ForYou : Playlists;

    function selectTab(name) {
        setTab(name);
        setCollection(null);
        setFailed(false);
    }

    async function play(videoId) {
        if (!videoId || pending) return;
        setPending(videoId);
        setFailed(false);
        try {
            await streamSong(videoId);
        } catch {
            setFailed(true);
        } finally {
            setPending(null);
        }
    }

    const playback = { play, pending };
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
