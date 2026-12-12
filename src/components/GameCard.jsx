import { Link } from '../lib/router'
export function GameArt({game}) {
 return <div className={'game-art art-'+game.id+(game.online?' browser-art':'')}>
  <img className="game-cover" src={game.cover||game.image} alt={game.title+' complete official artwork'} loading="lazy" width={game.artWidth||1400} height={game.artHeight||788}/>
  {!game.online&&<img className="portal-card-icon" src={game.image} alt="" loading="lazy" width="192" height="192"/>}
  <span className={'portal-platform '+(game.online?'is-browser':'')}>{game.online?'Play online':game.category==='Wallpapers'?'Wallpaper app':'Google Play'}</span>
 </div>
}
export default function GameCard({game,className=''}) {
 const content=<><GameArt game={game}/><div className="game-card-copy"><h3>{game.title}</h3><span className="game-card-category">{game.category}</span></div></>
 return game.online?<Link to="/play/magnet-shift" className={'game-card '+className}>{content}</Link>:<a href={game.link} target="_blank" rel="noopener noreferrer" className={'game-card '+className} aria-label={game.title+' on Google Play'}>{content}</a>
}
