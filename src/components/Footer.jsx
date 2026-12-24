import { Link } from '../lib/router'
import { developerUrl } from '../data/portfolio'
export default function Footer(){return <footer className="portal-footer"><span>&copy; 2026 <a href={developerUrl} target="_blank" rel="noopener noreferrer">SmartAxis</a></span><nav aria-label="Footer navigation"><Link to="/guides">Game guides</Link><Link to="/about">About</Link><Link to="/contact">Support</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link></nav></footer>}
