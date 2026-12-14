import {gamesForCatalogue} from '../data/game-collections'
import {useDiscovery} from '../lib/discovery'
import GameCard from './GameCard'

export default function GameCollection({androidOnly=false,onlineOnly=false,collection}){
 const {query,setQuery}=useDiscovery()
 const available=gamesForCatalogue({androidOnly,onlineOnly,collection})
 const games=available.filter(game=>(game.title+' '+(onlineOnly?game.browserTitle||'':'')+' '+game.category).toLowerCase().includes(query.toLowerCase().trim()))
 return <>{query.trim()&&games.length>0?<div className="collection-filter-status"><span role="status">Showing {games.length} of {available.length} games</span><button onClick={()=>setQuery('')}>Show all games</button></div>:<span className="sr-only" aria-live="polite">{games.length} games found</span>}<div className="gaming-grid">{games.map((game,index)=><GameCard game={game} priority={index===0} storeOnly={androidOnly} key={game.id}/>)}</div>{!games.length&&<div className="gaming-empty"><h2>No games found</h2><button className="gaming-outline-button" onClick={()=>setQuery('')}>Clear search</button></div>}</>
}
