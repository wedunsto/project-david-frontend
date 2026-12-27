// API request to access YouTube Music information
const API_URL = import.meta.env.VITE_API_URL;

// Returns a list of sections: [{ title, contents: [...] }]
export const getRecommendations = async () => {
    const response = await fetch(`${API_URL}/recommendations`);

    // fetch only rejects on network failures, so check for 4xx/5xx here
    if (!response.ok) {
        throw new Error(`Failed to load recommendations (${response.status})`);
    }

    const sections = await response.json();

    // The API can return untitled sections with nothing in them
    return sections.filter((section) => section.contents.length > 0);
}
