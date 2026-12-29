// Contains the api calls that control the Pi itself
// Served by the same backend as the LAN videos
const SYSTEM_URL = import.meta.env.VITE_VIDEOS_URL;

// Reboots the Pi. Resolves once the reboot is accepted, before it shuts down
const rebootPi = async () => {
    const response = await fetch(`${SYSTEM_URL}/system/reboot`, { method: "POST" });

    // fetch only rejects on network failures, so check for 4xx/5xx here
    if (!response.ok) {
        throw new Error(`Failed to reboot (${response.status})`);
    }
}

// Powers off the Pi. Resolves once the shutdown is accepted, before it goes down
const shutdownPi = async () => {
    const response = await fetch(`${SYSTEM_URL}/system/shutdown`, { method: "POST" });

    if (!response.ok) {
        throw new Error(`Failed to shut down (${response.status})`);
    }
}

export {
    rebootPi,
    shutdownPi
}
