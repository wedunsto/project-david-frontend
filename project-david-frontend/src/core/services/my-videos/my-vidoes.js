// Contains all the api calls for LAN videos
const VIDEO_URL = import.meta.env.VITE_VIDEOS_URL;

// Returns a list of shows
const getShows = async () => {
    const response = await fetch(`${VIDEO_URL}/show_names`);

    // fetch only rejects on network failures, so check for 4xx/5xx here
    if (!response.ok) {
        throw new Error(`Failed to load shows (${response.status})`);
    }

    // The API wraps the list in an object: { "shows": [...] }
    const { shows } = await response.json();

    return shows;
}

// Play the video given the show and episode / movie name
const playVideo = async (video_path) => {
    const response = await fetch(`${VIDEO_URL}/stream`,{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ video_path })
    });

    if (!response.ok) {
        throw new Error(`Failed to play video (${response.status})`);
    }
}

export {
    getShows,
    playVideo
}

export async function getEpisodes(title) {
    const response = await fetch(`${VIDEO_URL}/episodes/${encodeURIComponent(title)}`)
    if (!response.ok) throw new Error('Could not load episodes')
    return response.json()
}
