import { useEffect, useRef, useState } from 'react'
import { Link } from '../lib/router'
import { useRouter } from '../lib/RouterContext'
import { useDiscovery } from '../lib/discovery'
import Brand from './Brand'
import PortalIcon from './PortalIcon'
import ThemeToggle from './ThemeToggle'

export default function Header(){
 const {path,navigate}=useRouter()
 const {query,setQuery,resetDiscovery}=useDiscovery()
 const [menu,setMenu]=useState(false)
 const [collapsed,setCollapsed]=useState(false)
 const toggle=useRef(null),navigation=useRef(null)
 useEffect(()=>{const close=()=>setMenu(false);window.addEventListener('popstate',close);window.addEventListener('resize',close);return()=>{window.removeEventListener('popstate',close);window.removeEventListener('resize',close)}},[])
 function reset(){resetDiscovery();setMenu(false)}
 function browse(term){setQuery(term);if(!['/','/play'].includes(path))navigate('/play');setMenu(false)}
 function search(event){event.preventDefault();if(!['/','/games','/apps','/apps/games','/play'].includes(path))navigate('/games');setMenu(false)}
 useEffect(()=>{
  if(!menu)return
  const mobile=window.matchMedia('(max-width:760px)').matches,previous=document.body.style.overflow
  if(mobile){document.body.style.overflow='hidden';navigation.current?.querySelector('a')?.focus()}
  function key(event){
   if(event.key==='Escape'){setMenu(false);toggle.current?.focus()}
   if(mobile&&event.key==='Tab'){const controls=[toggle.current,...navigation.current.querySelectorAll('a,button')],index=controls.indexOf(document.activeElement);if(event.shiftKey&&index<=0){event.preventDefault();controls.at(-1)?.focus()}else if(!event.shiftKey&&index===controls.length-1){event.preventDefault();controls[0]?.focus()}}
  }
  document.addEventListener('keydown',key)
  return()=>{if(mobile)document.body.style.overflow=previous;document.removeEventListener('keydown',key)}
 },[menu])
 const links=[['/','Home','home'],['/play','Offline Games','online'],['/games','Play Store Games','store'],['/about','About the studio','info'],['/contact','Player support','support'],['/privacy','Privacy Policy','privacy']]
 const categories=[['Fruit games','fruit','fruit'],['Emoji games','emoji','smile'],['Puzzle games','puzzle','puzzle'],['Board games','board','board'],['Arcade games','arcade','online']]
 function item([to,label,icon],index){return <div className={index===3?'rail-item rail-separated':'rail-item'} key={to}><Link to={to} className={(to==='/play'?path.startsWith('/play'):path===to)?'selected':''} aria-label={label} title={label} aria-current={(to==='/play'?path.startsWith('/play'):path===to)?'page':undefined} onClick={reset}><PortalIcon name={icon} size={23}/><span className="rail-label">{label}</span></Link></div>}
 return <header className={'gaming-header portal-header '+(menu?'navigation-open ':'')+(collapsed?'is-collapsed':'')}><div className="portal-topbar"><button ref={toggle} className="portal-menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="main-navigation" onClick={()=>setMenu(!menu)}><span/><span/><span/></button><button className="desktop-sidebar-toggle" aria-label={collapsed?'Expand sidebar':'Collapse sidebar'} aria-expanded={!collapsed} aria-controls="main-navigation" onClick={()=>setCollapsed(!collapsed)}><span/><span/><span/></button><Brand/><form className="portal-search" role="search" onSubmit={search}><PortalIcon name="search" size={19}/><label className="sr-only" htmlFor="portal-search">Search games</label><input id="portal-search" type="search" placeholder="Search games" value={query} onChange={event=>setQuery(event.target.value)}/><button type="submit" aria-label="Submit game search">Search</button></form><ThemeToggle/><Link className="portal-online-button" to="/play" onClick={reset}><span aria-hidden="true">&#9654;</span> Play now</Link></div>
 {menu&&<button className="portal-menu-backdrop" aria-label="Dismiss navigation" tabIndex={-1} onClick={()=>setMenu(false)}/>}
 <nav ref={navigation} className={'portal-sidebar icon-sidebar restored-sidebar '+(menu?'is-open':'')} id="main-navigation" aria-label="Main navigation">{links.slice(0,3).map(item)}<div className="sidebar-section-label">BROWSE GAMES</div>{categories.map(([label,term,icon])=><div className="rail-item" key={term}><button aria-label={'Browse '+label} title={label} aria-pressed={query.toLowerCase()===term} onClick={()=>browse(term)}><PortalIcon name={icon} size={21}/><span className="rail-label">{label}</span></button></div>)}{links.slice(3).map((link,index)=>item(link,index+3))}</nav></header>
}
