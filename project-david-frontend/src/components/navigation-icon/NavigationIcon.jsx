import './NavigationIcon.css';
import home from '../../assets/home.svg';
import stars from '../../assets/stars.svg';
import starsActive from '../../assets/stars-active.svg';
import playlists from '../../assets/playlists.svg';
import playlistsActive from '../../assets/playlists-active.svg';

const icons = {
    Home: [home],
    'For You': [stars, starsActive],
    Playlists: [playlists, playlistsActive],
};

export default function NavigationIcon({ title, selected, onClick }) {
    return (
        <button className="music-tab" aria-current={selected ? 'page' : undefined} onClick={onClick}>
            <img src={icons[title][selected ? 1 : 0]} alt="" />
            {title}
        </button>
    );
}
