import { Link } from '../lib/router'
import GameCollection from '../components/GameCollection'
export default function GameLibrary({onlineOnly=false}) {
 return <div className="gaming-container portal-library-page platform-library"><h1 className="sr-only">{onlineOnly?'Offline Games':'Play Store Games'} by SmartXApp Studio</h1><nav className="platform-tabs" aria-label="Game platform"><Link to="/play" aria-current={onlineOnly?'page':undefined}><span aria-hidden="true">&#9654;</span>Offline Games</Link><Link to="/games" aria-current={!onlineOnly?'page':undefined}><span className="store-tab-mark" aria-hidden="true">&#9654;</span>Play Store Games</Link></nav><GameCollection androidOnly={!onlineOnly} onlineOnly={onlineOnly}/></div>
}
