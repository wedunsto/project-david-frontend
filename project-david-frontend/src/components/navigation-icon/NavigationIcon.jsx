import "./NavigationIcon.css"
 
const NavigationIcon = ({title, selected, onClick}) => {
    const NAVIGATION_ICON = title == "Home"
    ? "src/assets/home.svg"
    : title == "For You"
    ? "src/assets/stars.svg"
    : title == "Playlists"
    ? "src/assets/playlists.svg"
    : null;

    const NAVIGATION_ICON_ACTIVE = title == "Home"
    ? "src/assets/home-active.svg"
    : title == "For You"
    ? "src/assets/stars-active.svg"
    : title == "Playlists"
    ? "src/assets/playlists-active.svg"
    : null;

    return(
        <button
            className={selected? "button-layout active-background" : "button-layout inactive-background"}
            onClick={onClick}>
            <img
                src={selected ? NAVIGATION_ICON_ACTIVE : NAVIGATION_ICON}
            />
            <span
            className={selected ? "active-text" : "inactive-text"}>
                {title}
            </span>
        </button>
    )
}

export default NavigationIcon;