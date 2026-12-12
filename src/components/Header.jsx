import { useEffect, useRef, useState } from 'react'
import { Link } from '../lib/router'
import { useRouter } from '../lib/RouterContext'
import { useDiscovery } from '../lib/discovery'
import Brand from './Brand'
import PortalIcon from './PortalIcon'
import {browserGames} from '../data/games'
const categories=[['Puzzle','puzzle'],['Arcade','arcade'],['Action','action'],['Strategy','strategy'],['Merge','merge'],['Board','strategy'],['Cards','game'],['Physics','physics'],['Wallpapers','image']]
export default function Header(){
 const {path,navigate}=useRouter()
 const {query,setQuery,category,setCategory,resetDiscovery}=useDiscovery()
 const [menu,setMenu]=useState(false)
 const toggle=useRef(null),navigation=useRef(null)
 useEffect(()=>{const onPop=()=>setMenu(false);const onResize=()=>{if(window.innerWidth>760)setMenu(false)};window.addEventListener('popstate',onPop);window.addEventListener('resize',onResize);return()=>{window.removeEventListener('popstate',onPop);window.removeEventListener('resize',onResize)}},[])
 function close(){setMenu(false)}
 function pickCategory(name){setCategory(name);setQuery('');if(!['/','/games','/apps','/apps/games'].includes(path))navigate('/games');close()}
 function reset(){resetDiscovery();close()}
 function search(event){event.preventDefault();setCategory('All games');if(!['/','/games','/apps','/apps/games'].includes(path))navigate('/games');close()}
 useEffect(()=>{if(!menu)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';navigation.current?.querySelector('a')?.focus();function key(event){if(event.key==='Escape'){setMenu(false);toggle.current?.focus()}if(event.key==='Tab'){const controls=[toggle.current,...navigation.current.querySelectorAll('a,button')];const index=controls.indexOf(document.activeElement);if(event.shiftKey&&index<=0){event.preventDefault();controls.at(-1)?.focus()}else if(!event.shiftKey&&index===controls.length-1){event.preventDefault();controls[0]?.focus()}}}document.addEventListener('keydown',key);return()=>{document.body.style.overflow=previous;document.removeEventListener('keydown',key)}},[menu])
 return <header className="gaming-header portal-header"><div className="portal-topbar"><button ref={toggle} className="portal-menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="main-navigation" onClick={()=>setMenu(!menu)}><span/><span/><span/></button><Brand/><form className="portal-search" role="search" onSubmit={search}><PortalIcon name="search" size={19}/><label className="sr-only" htmlFor="portal-search">Search games</label><input id="portal-search" type="search" placeholder="Search games and categories" value={query} onChange={event=>{setQuery(event.target.value);setCategory('All games')}}/><button type="submit" aria-label="Submit game search">Search</button></form><Link className="portal-online-button" to="/play" onClick={reset}><span aria-hidden="true">▶</span> Play online</Link></div>
 {menu&&<button className="portal-menu-backdrop" aria-label="Dismiss navigation" tabIndex={-1} onClick={close}/>}
 <nav ref={navigation} className={'portal-sidebar '+(menu?'is-open':'')} id="main-navigation" aria-label="Main navigation"><div className="portal-sidebar-main"><Link to="/" className={path==='/'?'selected':''} onClick={reset}><PortalIcon name="home"/><span>Home</span></Link><Link to="/games" className={path==='/games'&&category==='All games'?'selected':''} onClick={reset}><PortalIcon name="game"/><span>All games</span></Link><Link to="/play" className={path.startsWith('/play')?'selected':''} onClick={reset}><span className="sidebar-play" aria-hidden="true">▶</span><span>Play online</span><small>{browserGames.length}</small></Link></div><div className="portal-sidebar-label">CATEGORIES</div><div className="portal-sidebar-categories">{categories.map(([name,icon])=><button key={name} aria-label={'Browse '+name+' games'} aria-pressed={category===name} onClick={()=>pickCategory(name)}><PortalIcon name={icon}/><span>{name}</span></button>)}</div><div className="portal-sidebar-divider"/><Link to="/about" onClick={close}><PortalIcon name="info"/><span>About the studio</span></Link><Link to="/contact" onClick={close}><PortalIcon name="game"/><span>Player support</span></Link><div className="portal-sidebar-bottom"><span>Made by SmartXApp Studio</span><div><Link to="/privacy" onClick={close}>Privacy</Link><Link to="/terms" onClick={close}>Terms</Link></div></div></nav></header>
}
