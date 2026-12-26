import "NavigationIcon.css"

import { useState } from "react";
 
const NavigationIcon = ({title}) => {
    const [selected, setSelected] = useState(false);

    const NAVIGATION_ICON = title == "home"
    ? "src/assets/home.svg"
    : title == "For You"
    ? "src/assets/stars.svg"
    : title == "Playlists"
    ? "src/assets/playlists.svg"
    : null;

    const NAVIGATION_ICON_ACTIVE = title == "home"
    ? "src/assets/home-active.svg"
    : title == "For You"
    ? "src/assets/stars-active.svg"
    : title == "Playlists"
    ? "src/assets/playlists-active.svg"
    : null;

    const toggleSelected = () => {
        setSelected(!selected);
    }

    return(
        <button onClick={toggleSelected}>
            <img
                src={selected ? NAVIGATION_ICON_ACTIVE : NAVIGATION_ICON}
            />
            <span>{title}</span>
        </button>
    )
}

export default NavigationIcon;