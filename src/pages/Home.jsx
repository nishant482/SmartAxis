import { Link } from '../lib/router'
import { studioGames,androidGames } from '../data/games'
import { useDiscovery } from '../lib/discovery'
import GameCard from '../components/GameCard'
import GameCollection from '../components/GameCollection'
import PortalIcon from '../components/PortalIcon'
const featured=['hole-in','hungry-ball','water-sort','swarm-blaster','rotate-rings','knife-hit'].map(id=>androidGames.find(game=>game.id===id))
export default function Home(){
 const {query,category,setCategory}=useDiscovery()
 const discovering=!query&&category==='All games'
 return <div className="gaming-container portal-homepage"><div className="portal-page-heading"><div><h1>{discovering?'Discover your next game':query?'Search results':category+' games'}</h1><p>Games made by SmartXApp Studio. Pick one and start exploring.</p></div><span className="portal-library-count">{studioGames.length} titles</span></div>
 {discovering&&<><section className="portal-featured" aria-label="Featured games"><Link to="/play/magnet-shift" className="portal-featured-main"><img src="/games/magnet-shift.webp" alt="MAGNET SHIFT magnetic laboratory" width="1400" height="788" fetchPriority="high"/><span className="portal-featured-badge"><i/>PLAY IN YOUR BROWSER</span><div className="portal-featured-copy"><span>PHYSICS / PUZZLE</span><h2>MAGNET SHIFT</h2><p>Pull. Push. Escape. Your next challenge starts here.</p><strong><span aria-hidden="true">▶</span> Play now</strong></div></Link>{featured.map(game=><GameCard key={game.id} game={game} className="portal-featured-tile"/>)}</section>
 <div className="portal-category-row">{[['Puzzle','puzzle','water-sort'],['Arcade','arcade','hole-in'],['Action','action','worm-fight'],['Strategy','strategy','blockade']].map(([name,icon,id])=><button key={name} onClick={()=>setCategory(name)} aria-label={'Explore '+name+' category'}><PortalIcon name={icon} size={24}/><span>{name}<small>{studioGames.filter(game=>game.category===name).length} {studioGames.filter(game=>game.category===name).length===1?'game':'games'}</small></span><img src={androidGames.find(game=>game.id===id).image} alt="" width="50" height="50"/></button>)}</div></>}
 <section className="portal-collection-section"><div className="portal-section-heading"><h2>{discovering?'All games':query?'Matching titles':category+' collection'}</h2>{discovering&&<Link to="/play">Browse online games</Link>}</div><GameCollection/></section>
 <section className="portal-explainer"><PortalIcon name="game" size={28}/><div><h2>Your games. Your kind of break.</h2><p>Play MAGNET SHIFT directly in your browser, or open our Android titles on Google Play. Fruit Wallpapers is listed separately as a wallpaper app.</p></div></section></div>
}
