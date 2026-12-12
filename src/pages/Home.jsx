import { Link } from '../lib/router'
import { androidGames } from '../data/games'
import GameCollection from '../components/GameCollection'

const gameById = id => androidGames.find(game => game.id === id)
function Spotlight({ id }) {
  const game = gameById(id)
  return <a href={game.link} target="_blank" rel="noopener noreferrer" className="cabinet-poster">
    <img src={game.cover} alt={game.title + ' complete official artwork'} width={game.artWidth} height={game.artHeight} fetchPriority="high" />
    <span>{game.title}</span>
  </a>
}
export default function Home() {
  return <div className="arcade-home">
    <section className="arcade-hero">
      <div className="gaming-container arcade-hero-inner">
        <div className="arcade-hero-copy">
          <span className="arcade-eyebrow"><span aria-hidden="true">✳</span> SMALL STUDIO. BIG PLAY ENERGY.</span>
          <h1>PRESS PLAY.<br /><em>GET LOST.</em></h1>
          <p>Big puzzles. Tiny victories. Ridiculously good breaks. <br />Your next favourite game is waiting.</p>
          <div className="arcade-hero-actions"><Link to="/play/magnet-shift" className="gaming-button"><span aria-hidden="true">▶</span> PLAY IN BROWSER</Link><a href="#discover" className="gaming-outline-button">EXPLORE GAMES</a></div>
          <div className="arcade-platforms"><span>ANDROID</span><span>WEB BROWSER</span><span>ALL PLAY. NO BORING.</span></div>
        </div>
        <div className="hero-cabinet">
          <div className="cabinet-top"><span><i /><i /><i /></span><strong>THE GOOD STUFF</strong><span>FEATURED</span></div>
          <div className="cabinet-screen"><Spotlight id="hungry-ball" /><Spotlight id="hole-in" /><span className="game-on-sticker" aria-hidden="true">GAME<br />ON!</span></div>
          <div className="cabinet-bottom"><span><i /> READY FOR ONE MORE ROUND?</span><span aria-hidden="true">✦ ✦ ✦</span></div>
        </div>
      </div>
    </section>
    <div className="arcade-ticker" aria-label="Our game collection"><div className="gaming-container"><span>PUZZLE</span><i>✳</i><span>ARCADE</span><i>✳</i><span>ACTION</span><i>✳</i><span>STRATEGY</span><i>✳</i><span>JUST. ONE. MORE.</span></div></div>
    <section className="gaming-container instant-play-strip"><div className="instant-game-icon"><img src="/games/magnet-shift.webp" alt="MAGNET SHIFT" width="1400" height="788" /></div><div><span className="gaming-kicker">THE BROWSER ARCADE IS OPEN</span><h2>MAGNET SHIFT</h2><p>Pull. Push. Escape. 30 levels. No download.</p></div><Link to="/play/magnet-shift" className="gaming-button"><span aria-hidden="true">▶</span> PLAY FREE</Link></section>
    <section className="gaming-section gaming-container" id="discover"><div className="gaming-section-heading"><div><span className="gaming-kicker">PICK YOUR PLAY</span><h2>FIND YOUR<br /><em>NEXT OBSESSION.</em></h2></div><p>Brain teasers or all-out chaos?<br />There's a game here with your name on it.</p></div><GameCollection androidOnly /></section>
    <section className="arcade-browser-promo"><div className="gaming-container browser-promo-inner"><div><span className="gaming-kicker">NO DOWNLOAD. NO SIGN-UP.</span><h2>STRAIGHT INTO<br /><em>THE GOOD PART.</em></h2><p>Our magnetic puzzle adventure runs right in your browser. <br />Bring your curiosity. We'll bring the challenge.</p><Link to="/play" className="gaming-button">ENTER THE BROWSER ARCADE</Link></div><Link to="/play/magnet-shift" className="promo-game-screen" aria-label="Play MAGNET SHIFT"><img src="/games/magnet-shift.webp" alt="MAGNET SHIFT magnetic laboratory" width="1400" height="788" loading="lazy" /><span aria-hidden="true">▶</span><strong>MAGNET SHIFT</strong></Link></div></section>
  </div>
}
