import {Link} from '../lib/router'
import {androidGames} from '../data/games'
import {gameCollections} from '../data/game-collections'
import {useDiscovery} from '../lib/discovery'

export function HomeGameIntro(){
 const {resetDiscovery}=useDiscovery()
 return <section className="library-guide home-game-intro"><h2>Play free online games without downloading</h2><p>Play free online games on a phone, tablet or PC with SmartXApp Studio. Choose <Link to="/play/chess">Chess against the computer</Link> for a board game, <Link to="/play/blockade">Blockade</Link> for a strategy board match, <Link to="/play/water-sort">Water Sort</Link> for bottle-sorting puzzles, or <Link to="/play/fruit-rush">Fruit Rush</Link> for fruit-slicing arcade play. The browser editions open here without installing an app.</p><p>Looking for something different? Browse our puzzle, board, emoji, fruit and arcade collections below. Each game page includes its controls and playing tips. An internet connection is needed to load the game files, and saved progress stays in your browser on this device.</p><nav aria-label="Browse game collections">{gameCollections.map(topic=><Link key={topic.path} to={topic.path} onClick={resetDiscovery}>{topic.label}</Link>)}<Link to="/guides">Game guides & playing tips</Link></nav><p className="game-edition-link">For Android apps, visit the <Link to="/games" onClick={resetDiscovery}>official Play Store game collection</Link>.</p></section>
}
export function AndroidGameDirectory(){
 return <section className="library-guide android-game-directory"><h2>Android games from SmartXApp Studio</h2><p>The cards above open our official Google Play listings. To learn about an Android game before leaving this website, open its game information below. Browser and Android editions can have different modes and separate saved progress.</p><details><summary>Game details and Android editions</summary><nav aria-label="Android game details">{androidGames.map(game=><Link key={game.id} to={'/portfolio/'+game.id}>{game.title}</Link>)}</nav></details></section>
}
