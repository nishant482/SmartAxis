import GameCollection from '../components/GameCollection'
import { useDiscovery } from '../lib/discovery'
export default function GameLibrary({onlineOnly=false}) {
 const {query,category}=useDiscovery()
 return <div className="gaming-container portal-library-page"><div className="portal-page-heading"><div><h1>{onlineOnly?'Play online':query?'Search results':category==='All games'?'All games':category+' games'}</h1><p>{onlineOnly?'Fruit, chess, water sorting, emoji matching and magnetic puzzles. Pick a game and play right here.':'Explore the complete SmartXApp Studio game and app collection.'}</p></div></div><GameCollection onlineOnly={onlineOnly}/>{onlineOnly&&<div className="portal-online-notes"><div><strong>No installation</strong><p>Click a game, then press Play.</p></div><div><strong>Mouse & touch</strong><p>Play on desktop or mobile.</p></div><div><strong>Your own progress</strong><p>Saves stay on this device and browser.</p></div></div>}</div>
}
