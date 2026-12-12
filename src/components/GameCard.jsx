import { Link } from '../lib/router'
export function GameArt({game}) {
 const source=game.featureGraphic||game.cover||game.image
 return <div className={'game-art art-'+game.id+(game.online?' browser-art':'')}>
  <img className="game-cover" src={source} alt={game.title+' official feature graphic'} loading="lazy" width={game.featureWidth||game.artWidth||1400} height={game.featureHeight||game.artHeight||788}/>
 </div>
}
export default function GameCard({game,className=''}) {
 const content=<><GameArt game={game}/><div className="game-card-copy"><img className="portal-title-logo" src={game.id==='magnet-shift'?'/games/gamepad.svg':game.image} alt="" loading="lazy" width="48" height="48"/><div className="portal-card-title"><h3>{game.title}</h3><span className="card-studio">SmartXApp Studio</span><span className="game-card-category">{game.category}<small className={game.online?'is-browser':''}>{game.online?'Play online':game.category==='Wallpapers'?'App':'Google Play'}</small></span></div>{game.online&&<span className="card-play-badge" aria-hidden="true">▶</span>}</div></>
 return game.online?<Link to={game.playPath} className={'game-card '+className}>{content}</Link>:<a href={game.link} target="_blank" rel="noopener noreferrer" className={'game-card '+className} aria-label={game.title+' on Google Play'}>{content}</a>
}
