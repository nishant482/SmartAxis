import { studioGames } from '../data/games'
import { useDiscovery } from '../lib/discovery'
import GameCard from './GameCard'
export default function GameCollection({androidOnly=false,onlineOnly=false}) {
 const {query,setQuery}=useDiscovery()
 const available=studioGames.filter(game=>(!androidOnly||!!game.packageId)&&(!onlineOnly||game.online))
 const highlights=onlineOnly?['fruit-merge-drop','hole-in','water-sort','chess','emoji-puzzle','roll-dice','fruit-drop','guess-emoji','fruit-rush','block-blast','color-connect','knife-hit']:['worm-fight','water-sort','tidy-house','arrow-puzzle','fruit-wallpapers','color-connect']
 const games=available.filter(game=>(game.title+' '+(onlineOnly?game.browserTitle||'':'')+' '+game.category).toLowerCase().includes(query.toLowerCase().trim())).sort((a,b)=>(highlights.includes(a.id)?highlights.indexOf(a.id):99)-(highlights.includes(b.id)?highlights.indexOf(b.id):99))
 return <><span className="sr-only" aria-live="polite">{games.length} games found</span><div className="gaming-grid">{games.map(game=><GameCard game={game} storeOnly={androidOnly} key={game.id}/>)}</div>{!games.length&&<div className="gaming-empty"><h2>No games found</h2><button className="gaming-outline-button" onClick={()=>setQuery('')}>Clear search</button></div>}</>
}
