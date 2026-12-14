import { Link } from '../lib/router'
import { useDiscovery } from '../lib/discovery'
export function GameArt({game,priority=false}) {
 const source=game.featureGraphic||game.cover||game.image
 return <div className={'game-art art-'+game.id+(game.online?' browser-art':'')}>
  <img className="game-cover" src={source} alt={game.title+' game artwork'} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} width={game.featureWidth||game.artWidth||1400} height={game.featureHeight||game.artHeight||788}/>
 </div>
}
export default function GameCard({game,className='',storeOnly=false,priority=false}) {
 const {setPlayRequest}=useDiscovery()
 const playable=game.online&&!storeOnly
 const displayGame=playable?{...game,title:game.browserTitle||game.title,image:game.browserImage||game.image,featureGraphic:game.browserFeatureGraphic||game.featureGraphic}:game
 const content=<><GameArt game={displayGame} priority={priority}/><div className="game-card-copy"><img className="portal-title-logo" src={displayGame.image} alt="" loading="lazy" width="48" height="48"/><div className="portal-card-title"><h3>{displayGame.title}</h3><span className="card-studio">SmartXApp Studio</span></div>{playable&&<span className="card-play-badge" aria-hidden="true">&#9654;</span>}</div></>
 return playable?<Link to={game.playPath} onClick={event=>{if(event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey)setPlayRequest(game.id)}} className={'game-card '+className}>{content}</Link>:<a href={game.link} target="_blank" rel="noopener noreferrer" className={'game-card '+className} aria-label={game.title+' on Google Play'}>{content}</a>
}
