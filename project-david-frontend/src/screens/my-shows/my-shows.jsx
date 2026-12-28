import {useEffect, useState} from 'react'
import {Link, useSearchParams} from 'react-router'
import {getShows, getEpisodes, playVideo} from '../../core/services/my-videos/my-vidoes'
import ShowCard from '../../components/show-card/show-card'
import Clock from '../../components/clock/Clock'
import './my-videos.css'

const streamVideo = async (show_name, title) => {
  const response = await playVideo(`${show_name}/${title}`);
}

function Episodes({show_name, titles, onSelect, selected}) {
  return <div className="video-list">
    {[...titles].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).map(title=>
      <button key={title} onClick={()=>{onSelect(title); streamVideo(show_name, title)}} aria-pressed={selected===title}>{title.split('.')[0]}</button>)}
  </div>
}

function Library({title}) {
  const [data,setData] = useState(null)
  const [selected,onSelect] = useState(null)
  const [failed,setFailed] = useState(false)
  useEffect(()=>{
    let active = true
    const load = title ? getEpisodes(title) : getShows()
    load.then(result=>{if(active) setData(result)})
      .catch(()=>{if(active) setFailed(true)})
    return ()=>{active=false}
  },[title])
  if (failed) return <p role="alert">Could not load the video library.</p>
  if (!data) return <p role="status">Loading…</p>
  if (!title) return data.length ? <div className="video-grid">
    {data.map(name=><ShowCard key={name} title={name}/>)}
  </div> : <p>No shows found.</p>
  const groups = (data.seasonEpisodes ?? []).flatMap(group=>Object.entries(group))
  const props = {selected,onSelect,show_name:title}
  return <>
    {data.episodes?.length ? <Episodes titles={data.episodes} {...props}/> : null}
    {groups.map(([season,titles])=><details key={season}>
      <summary>{season}</summary><Episodes titles={titles} {...props}/>
    </details>)}
    {!groups.length && !data.episodes?.length && <p>No episodes found.</p>}
  </>
}

export default function MyShows() {
  const [params] = useSearchParams()
  const title = params.get('show') || ''
  return <main className="videos">
    <header>
      <Link to={title?'/my-video':'/'} aria-label={title?'Back to My Videos':'Back to Home'}>←</Link>
      <h1>{title || 'My Videos'}</h1><Clock/>
    </header>
    <Library key={title} title={title}/>
  </main>
}
