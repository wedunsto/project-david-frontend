import { useState, useEffect } from "react";
import { getRecommendations } from "../../core/services/youtube-music/youtube-music";

const ForYou = () => {
    const [recommendations, setRecommendations] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        getRecommendations()
        .then(setRecommendations)
        .catch(setError);
    }, []);

    if (error) return <p>Couldn't load recommendations</p>;
}

export default ForYou;