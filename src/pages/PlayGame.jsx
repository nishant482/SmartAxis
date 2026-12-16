import { useEffect,useRef,useState } from 'react'
import { Link } from '../lib/router'
import { useDiscovery } from '../lib/discovery'
import { browserGames } from '../data/games'
import GameCard from '../components/GameCard'
import GameGuide from '../components/GameGuide'
import GameReviews from '../components/GameReviews'
import { trackActivity } from '../lib/guest-activity'

function frameStatus(frame){
 try{
  const doc=frame?.contentDocument,startup=doc?.getElementById('game-startup')
  if(startup&&/could not|couldn't/i.test(startup.textContent))return 'failed'
  if(doc?.querySelector('flutter-view')&&!startup)return 'ready'
  if(frame?.contentWindow?.CIH?.mode==='play')return 'ready'
 }catch{ /* Readiness is checked only for our own game frames. */ }
 return 'loading'
}

export default function PlayGame({game}){
 const {playRequest,setPlayRequest,resetDiscovery}=useDiscovery()
 const [started,setStarted]=useState(()=>playRequest===game.id)
 const [loaded,setLoaded]=useState(false),[slow,setSlow]=useState(false),[failed,setFailed]=useState(false)
 const [reload,setReload]=useState(0),[theater,setTheater]=useState(false),[message,setMessage]=useState('')
 const [frameScale,setFrameScale]=useState(1),[played,setPlayed]=useState(false)
 const frame=useRef(null),player=useRef(null)
 const countedStart=useRef(false)
 useEffect(()=>{if(loaded&&!countedStart.current){countedStart.current=true;trackActivity('game_start',game.id)}},[loaded,game.id])
 const title=game.browserTitle||game.title,art=game.browserFeatureGraphic||game.featureGraphic||game.cover||game.image
 useEffect(()=>{if(playRequest===game.id)setPlayRequest(null)},[playRequest,game.id,setPlayRequest])
 useEffect(()=>{
  if(!game.viewport||!player.current)return
  const fit=()=>{const box=player.current.getBoundingClientRect();setFrameScale(Math.min(box.width/game.viewport.width,box.height/game.viewport.height))}
  const observer=new ResizeObserver(fit);observer.observe(player.current)
  return()=>observer.disconnect()
 },[game.viewport])
 useEffect(()=>{
  if(!started)return
  const poll=setInterval(()=>{const status=frameStatus(frame.current);if(status==='ready'){setLoaded(true);setPlayed(true);frame.current?.focus();clearInterval(poll)}else if(status==='failed'){setFailed(true);clearInterval(poll)}},200)
  const patience=setTimeout(()=>setSlow(true),15000)
  return()=>{clearInterval(poll);clearTimeout(patience)}
 },[started,reload,game.id])
 async function fullscreen(){
  try{if(document.fullscreenElement)await document.exitFullscreen();else if(player.current?.requestFullscreen){await player.current.requestFullscreen();try{await screen.orientation?.lock?.(game.mobilePortrait&&window.matchMedia('(max-width:760px)').matches?'portrait':game.orientation)}catch{ /* Optional rotation support. */ }}else setMessage('Use Open game for a larger view.')}
  catch{setMessage('Use Open game for a larger view.')}
 }
 function restart(){setLoaded(false);setSlow(false);setFailed(false);setReload(value=>value+1)}
 function close(){setStarted(false);setLoaded(false);setSlow(false);setFailed(false)}
 return <div className={'gaming-container player-page wide-player-page '+(theater?'is-theater':'')}>
  <nav className="sr-only" aria-label="Breadcrumb"><Link to="/play" onClick={resetDiscovery}>Offline Games</Link><span>{title}</span></nav>
  <div className="play-layout"><div className="play-main"><div className="player-box">
   <section ref={player} className={'game-player wide-stage '+(game.orientation==='portrait'?'is-portrait':game.mobilePortrait?'is-mobile-portrait':'is-landscape')} aria-label={title+' game player'}>
    <div className="stage-backdrop" aria-hidden="true"/>
    {started?<>
     <iframe key={reload} ref={frame} className={'stage-frame '+(game.orientation==='portrait'?'portrait-frame ':'')+(game.viewport?'fixed-viewport-frame ':'')+(loaded?'is-ready':'')} style={game.viewport?{'--runtime-width':game.viewport.width+'px','--runtime-height':game.viewport.height+'px','--runtime-scale':frameScale}:undefined} title={'Play '+title} src={game.browserSrc} allow="fullscreen; autoplay" allowFullScreen/>
     {!loaded&&<div className="player-loading" role="status"><img src={game.browserImage||game.image} alt="" width="60" height="60"/><strong>{title}</strong>{!failed&&<span className="game-loading-spinner" aria-hidden="true"/>}<span>{failed?'This game could not open.':slow?'Taking a little longer…':'Getting your game ready…'}</span>{(slow||failed)&&<button onClick={restart}>Try again</button>}</div>}
    </>:<div className="stage-poster"><img className="stage-poster-art" src={art} alt={title+' game preview'}/><button className="stage-start" onClick={()=>setStarted(true)} aria-label={'Play '+title}><span aria-hidden="true">&#9654;</span><strong>Play now</strong></button></div>}
   </section>
   <div className="player-actionbar"><div className="player-game-title"><img src={game.browserImage||game.image} alt="" width="32" height="32"/><h1>{title}</h1></div><div className="player-actions">{started&&<button onClick={restart} aria-label="Restart game">Restart</button>}<button className="wide-view-toggle" onClick={()=>setTheater(!theater)} aria-pressed={theater}>{theater?'Standard view':'Wide view'}</button><a href={game.browserSrc} target="_blank" rel="noopener noreferrer">Open game</a><button onClick={fullscreen}>Fullscreen</button>{started&&<button onClick={close}>Close game</button>}</div></div>
  </div>{message&&<p role="status" className="player-message">{message}</p>}
  <details className="player-help"><summary>How to play {title}</summary><p>{game.instructions}</p><dl>{game.controls.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl><p>Progress stays in this browser on this device. Clearing site data removes your save. Android and browser saves are separate.</p>{game.link&&<a href={game.link} target="_blank" rel="noopener noreferrer">Get on Google Play</a>}</details><GameGuide game={game}/><GameReviews game={game} played={played}/>
  </div><aside className="play-next" aria-label="More browser games"><h2>Play next</h2><div className="play-next-grid">{browserGames.filter(other=>other.id!==game.id).slice(0,8).map(other=><GameCard key={other.id} game={other} imageSizes="(max-width:760px) 33vw, 160px"/>)}</div><Link to="/play" className="play-next-all" onClick={resetDiscovery}>Browse Offline Games</Link></aside></div>
 </div>
}
