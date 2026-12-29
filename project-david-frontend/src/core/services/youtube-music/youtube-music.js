// API request to access YouTube Music information
const API_URL = import.meta.env.VITE_API_URL;

// Returns a list of sections: [{ title, contents: [...] }]
const getRecommendations = async () => {
    const response = await fetch(`${API_URL}/recommendations`);

    // fetch only rejects on network failures, so check for 4xx/5xx here
    if (!response.ok) {
        throw new Error(`Failed to load recommendations (${response.status})`);
    }

    const sections = await response.json();

    // The API can return untitled sections with nothing in them
    return sections.filter((section) => section.contents.length > 0);
}

// Return a list of playlists
const getPlaylists = async () => {
    const response = await fetch(`${API_URL}/playlists`);

    if (!response.ok) {
        throw new Error(`Failed to load playlists (${response.status})`);
    }

    // The API wraps the list in an object: { playlists: [...] }
    const { playlists } = await response.json();

    return playlists;
}

// Returns one playlist with its songs: { title, thumbnails, tracks: [...] }
const getPlaylist = async (playlistId) => {
    const response = await fetch(`${API_URL}/playlist/${encodeURIComponent(playlistId)}`);

    if (!response.ok) {
        throw new Error(`Failed to load playlist (${response.status})`);
    }

    return response.json();
}

// Starts playing a song. Returns { status }
const streamSong = async (videoId) => {
    const response = await fetch(`${API_URL}/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId })
    });

    if (!response.ok) {
        throw new Error(`Failed to stream song (${response.status})`);
    }

    return response.json();
}

// Plays a list of songs in order, starting with the first. Returns { status, tracks }
const playSongs = async (videoIds) => {
    const response = await fetch(`${API_URL}/play_songs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playlist: videoIds })
    });

    if (!response.ok) {
        throw new Error(`Failed to play songs (${response.status})`);
    }

    return response.json();
}

// Skips to the next song in the list being played
const nextSong = async () => {
    const response = await fetch(`${API_URL}/next_song`);

    if (!response.ok) {
        throw new Error(`Failed to skip song (${response.status})`);
    }

    return response.json();
}

// Pauses the current song, or resumes it if it is already paused.
// The returned status is always "paused"; use getPlayerStatus for the real state
const togglePause = async () => {
    const response = await fetch(`${API_URL}/toggle_pause`);

    if (!response.ok) {
        throw new Error(`Failed to toggle pause (${response.status})`);
    }

    return response.json();
}

// Returns what the player is doing: { videoId, paused, hasNext }. videoId is null when nothing is playing
const getPlayerStatus = async () => {
    const response = await fetch(`${API_URL}/player_status`);

    if (!response.ok) {
        throw new Error(`Failed to load player status (${response.status})`);
    }

    return response.json();
}

export {
    getRecommendations,
    getPlaylists,
    getPlaylist,
    streamSong,
    playSongs,
    nextSong,
    togglePause,
    getPlayerStatus
}
