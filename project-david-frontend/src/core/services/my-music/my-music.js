// Music and videos are served by the same local backend.
const base = import.meta.env.VITE_VIDEOS_URL;

async function request(route, body) {
    const response = await fetch(`${base}/${route}`, body ? {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    } : { cache: 'no-store' });
    if (!response.ok) throw new Error(`${route} failed (${response.status})`);
    return response.json();
}

export async function getLocalSongs() {
    const { songs } = await request('local_songs');
    return songs;
}

export const playSong = filename => request('play_song', { filename });
export const playLocalSong = filename => request('play_local_song', { filename });
export const playSongs = playlist => request('play_songs', { playlist });
export const togglePause = () => request('toggle_pause');
export const nextSong = () => request('next_song');
export const getPlayerStatus = () => request('player_status');
