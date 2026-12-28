import { Link } from 'react-router'
import './show-card.css'

// Artwork overrides only. The API determines which cards appear.
const art = new Map([
  ['Digimon', new URL('../../assets/shows/digimon.jpg', import.meta.url).href],
  ['Digimon Frontier', new URL('../../assets/shows/digimonfrontier.webp', import.meta.url).href],
  ['Digimon Tamers', new URL('../../assets/shows/digimontamers.png', import.meta.url).href],
  ['Durarara', new URL('../../assets/shows/durarara.webp', import.meta.url).href],
  ['Durararax2', new URL('../../assets/shows/durararax2.jpg', import.meta.url).href],
  ['Eureka Seven', new URL('../../assets/shows/eurekaseven.webp', import.meta.url).href],
  ['Fate Apocrypha', new URL('../../assets/shows/fateapocrypha.png', import.meta.url).href],
  ['Haikyuu!!', new URL('../../assets/shows/haikyuu.png', import.meta.url).href],
  ['Hunter X Hunter', new URL('../../assets/shows/hunterxhunter.jpg', import.meta.url).href],
  ['KonoSuba', new URL('../../assets/shows/konosuba.webp', import.meta.url).href],
  ['Laptop', new URL('../../assets/shows/laptop.svg', import.meta.url).href],
  ['Log Horizon', new URL('../../assets/shows/loghorizon.png', import.meta.url).href],
  ['Movies', new URL('../../assets/shows/movies.jpg', import.meta.url).href],
  ['Naruto', new URL('../../assets/shows/naruto.jpg', import.meta.url).href],
  ['Parks and Recreation', new URL('../../assets/shows/parksandrecreation.jpg', import.meta.url).href],
  ['Psycho Pass', new URL('../../assets/shows/psychopass.jpg', import.meta.url).href],
  ['Rurouni Kenshin', new URL('../../assets/shows/rurounikenshin.jpg', import.meta.url).href],
  ['S-CRY-ED', new URL('../../assets/shows/s-cry-ed.png', import.meta.url).href],
  ['Samurai Champloo', new URL('../../assets/shows/samuraichamploo.png', import.meta.url).href],
  ['Seraph of The End', new URL('../../assets/shows/seraphoftheend.avif', import.meta.url).href],
  ['Soul Eater', new URL('../../assets/shows/souleater.webp', import.meta.url).href],
  ['The Office', new URL('../../assets/shows/theoffice.jpg', import.meta.url).href],
  ['Zoids - Chaotic Century', new URL('../../assets/shows/zoidschaoticcentury.png', import.meta.url).href],
  ['Zoids - New Century Zero', new URL('../../assets/shows/zoidsnewcenturyzero.png', import.meta.url).href],
])

export default function ShowCard({title}) {
  const image = art.get(title)
  return <Link to={'/my-video?show=' + encodeURIComponent(title)}>
    {image ? <img className='card-image' src={image} alt="" loading="lazy"/> : <div className="video-placeholder" aria-hidden="true">▷</div>}
    {title}
  </Link>
}

