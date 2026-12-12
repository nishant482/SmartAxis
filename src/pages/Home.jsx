import { Link } from '../lib/router'
import { browserGames,studioGames } from '../data/games'
import { useDiscovery } from '../lib/discovery'
import GameCollection from '../components/GameCollection'
export default function Home(){
 const {query,category}=useDiscovery()
 const discovering=!query&&category==='All games'
 return <div className="gaming-container portal-homepage"><div className="portal-page-heading"><div><span className="portal-eyebrow">SMARTXAPP STUDIO / THE GAME COLLECTION</span><h1>{discovering?'Find your next favourite.':query?'Search results':category+' games'}</h1><p>Little puzzles. Big adventures. A game for every kind of break.</p></div><Link className="home-online-link" to="/play"><span className="online-dot"/>{browserGames.length} games to play instantly<span aria-hidden="true">▶</span></Link></div><section className="portal-collection-section" aria-label="Game collection"><div className="portal-section-heading"><h2>{discovering?'Explore the collection':query?'Matching titles':category+' collection'}</h2><span className="portal-library-count">{studioGames.length} titles</span></div><GameCollection/></section><section className="portal-explainer"><div><h2>Made for a little more play.</h2><p>Play our browser games instantly, or find your next Android game on Google Play. Every title is made by SmartXApp Studio.</p></div><Link to="/play">Play online</Link></section></div>
}
