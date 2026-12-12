import { studioGames,gameCategories } from '../data/games'
import { useDiscovery } from '../lib/discovery'
import GameCard from './GameCard'
export default function GameCollection({androidOnly=false,onlineOnly=false}) {
 const {query,setQuery,category,setCategory}=useDiscovery()
 const available=studioGames.filter(game=>(!androidOnly||!!game.packageId)&&(!onlineOnly||game.online))
 const effectiveCategory=onlineOnly?'All games':category
 const highlights=['worm-fight','water-sort','tidy-house','arrow-puzzle','fruit-wallpapers','color-connect']
 const games=available.filter(game=>(effectiveCategory==='All games'||effectiveCategory===game.category)&&(game.title+' '+game.category).toLowerCase().includes(query.toLowerCase().trim())).sort((a,b)=>(highlights.includes(a.id)?highlights.indexOf(a.id):99)-(highlights.includes(b.id)?highlights.indexOf(b.id):99))
 return <><div className="game-library-tools"><div className="game-filters" aria-label="Filter games by category">{!onlineOnly&&gameCategories.filter(name=>!androidOnly||name!=='Physics').map(name=><button key={name} aria-pressed={category===name} onClick={()=>setCategory(name)}>{name}</button>)}</div><span className="portal-result-count" aria-live="polite">{games.length} {games.length===1?'title':'titles'}</span></div><div className="gaming-grid">{games.map(game=><GameCard game={game} key={game.id}/>)}</div>{!games.length&&<div className="gaming-empty"><h2>No games found</h2><p>Try another search or choose a different category.</p><button className="gaming-outline-button" onClick={()=>{setCategory('All games');setQuery('')}}>Show all games</button></div>}</>
}
