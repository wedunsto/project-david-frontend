// Contains the api calls for the Pi's audio devices
// Served by the same backend as the LAN videos
const AUDIO_URL = import.meta.env.VITE_VIDEOS_URL;

// Connects to a device: "jbl" or "arctis". Takes several seconds to finish
const connectAudio = async (device) => {
    const response = await fetch(`${AUDIO_URL}/audio/${device}`, { method: "POST" });

    // fetch only rejects on network failures, so check for 4xx/5xx here
    if (!response.ok) {
        throw new Error(`Failed to connect to ${device} (${response.status})`);
    }
}

export {
    connectAudio
}
