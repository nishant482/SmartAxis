import {gameGuides} from '../data/game-guides'
import {gameCollections,gamesForCatalogue} from '../data/game-collections'
import {Link} from '../lib/router'
import {useDiscovery} from '../lib/discovery'

export default function GameGuide({game}){
 const {resetDiscovery}=useDiscovery()
 const guide=gameGuides[game.slug||game.id]
 if(!guide)return null
 const title=game.browserTitle||game.title
 const topics=gameCollections.filter(topic=>gamesForCatalogue({onlineOnly:true,collection:topic}).some(item=>item.id===game.id))
 return <section className="game-guide" aria-label={title+' guide'}><h2>About {title}</h2><p>{guide.overview}</p><h3>Playing tips</h3><p>{guide.tips}</p><details><summary>{guide.question}</summary><p>{guide.answer}</p></details><details><summary>Can I play {title} without downloading an app?</summary><p>Yes. Open this browser player on a supported phone, tablet or desktop. An internet connection is needed to load the game files. Browser saves stay on this device and do not sync with the Android app.</p></details><nav aria-label="Related game collections">{topics.map(topic=><Link key={topic.path} to={topic.path} onClick={resetDiscovery}>{topic.label}</Link>)}</nav>{game.packageId&&<p className="game-edition-link">Prefer the Android app? Read about <Link to={"/portfolio/"+game.id}>{game.title} for Android</Link> and open its official Google Play listing.</p>}</section>
}
