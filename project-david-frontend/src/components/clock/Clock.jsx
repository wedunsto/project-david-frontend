import { useEffect, useState } from "react";

const Clock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const id = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(id); // Stop the timer when the component is removed
    }, []);

    return(
        <span>{time.toLocaleTimeString([], {hour: "numeric", minute: "2-digit"})}</span>
    );
}

export default Clock;