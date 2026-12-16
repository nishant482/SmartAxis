import { useEffect, useRef } from 'react'
import { DiscoveryProvider } from './lib/DiscoveryContext'
import { Router } from './lib/router'
import { lazy, Suspense } from 'react'
import { useRouter } from './lib/RouterContext'
import { updateMetadata } from './lib/seo'
import { initializeAnalytics } from './lib/analytics'
import { recordGuestPage } from './lib/guest-activity'
import Header from './components/Header'
import Footer from './components/Footer'
import GameLibrary from './pages/GameLibrary'
import PlayGame from './pages/PlayGame'
import { browserGames } from './data/games'
import { gameCollections } from './data/game-collections'
import GameSupport from './pages/GameSupport'
import Home from './pages/Home'
import DevotionalApp from './pages/DevotionalApp'
import { devotionalPages } from './data/devotional'
import SanatanWallpapers from './pages/SanatanWallpapers'
import Blogs from './pages/Blogs'
import BlogDetail from './pages/BlogDetail'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Solutions from './pages/Solutions'
import Portfolio from './pages/Portfolio'
import ProjectDetail from './pages/ProjectDetail'
import About from './pages/About'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'
import PlayingGuides from './pages/PlayingGuides'
import {playingGuides} from './data/playing-guides'
import './App.css'

const Admin = lazy(() => import('./pages/Admin'))

const devotionalRoutes=Object.fromEntries(devotionalPages.map(page=>[page.path,[()=> <DevotionalApp path={page.path}/>,page.title]]))
const pages = {
  '/guides': [PlayingGuides,'Game guides'],
  ...Object.fromEntries(playingGuides.map(guide=>[guide.path,[()=> <PlayingGuides slug={guide.slug}/>,guide.title]])),
  ...devotionalRoutes,
  ...Object.fromEntries(gameCollections.map(topic=>[topic.path,[()=> <GameLibrary onlineOnly topic={topic}/>,topic.heading]])),
  '/games': [GameLibrary, 'Our games'],
  '/play': [() => <GameLibrary onlineOnly/>, 'Play online'],
  ...Object.fromEntries(browserGames.map(game=>[game.playPath,[()=> <PlayGame game={game}/>, 'Play '+game.title]])),
  '/apps/games': [GameLibrary, 'Android Games'],
  '/': [Home, 'Free online browser games'],
  '/apps': [GameLibrary, 'Our games'],
  '/apps/sanatan-wallpapers': [SanatanWallpapers, 'Sanatan Wallpapers'],
  '/websites': [Portfolio, 'Our websites'],
  '/blogs': [Blogs, 'Studio blog'],
  '/services': [Services, 'Our expertise'],
  '/solutions': [Solutions, 'Solutions for your business'],
  '/portfolio': [Portfolio, 'Successful Delivered Products'],
  '/about': [About, 'The studio'],
  '/contact': [GameSupport, 'Let’s talk'],
  '/privacy': [Privacy, 'Privacy'],
  '/terms': [Terms, 'Terms'],
}

function Site() {
  const { path } = useRouter()
  const isAdmin = path === '/admin' || path.startsWith('/admin/')
  const initial = useRef(true)
  const main = useRef(null)
  const [Page, title] = pages[path] || [NotFound, 'Page not found']
  const serviceSlug = path.startsWith('/services/') ? path.slice(10) : null
  const blogSlug = path.startsWith('/blogs/') ? path.slice(7) : null
  const projectSlug = path.startsWith('/portfolio/') ? path.slice(11) : null

  useEffect(() => {
    updateMetadata(path)
    initializeAnalytics(path)
    recordGuestPage(path)
    if (!initial.current) main.current?.focus({ preventScroll: true })
    initial.current = false
  }, [path, title, serviceSlug, projectSlug, isAdmin])

  if (isAdmin) return <Suspense fallback={<div className="resource-state">Loading admin…</div>}><Admin/></Suspense>
  return <div className="light-site gaming-site"><a href="#main" className="skip-link">Skip to content</a><Header/><main ref={main} id="main" tabIndex={-1}>{serviceSlug ? <ServiceDetail key={path} slug={serviceSlug}/> : projectSlug ? <ProjectDetail key={path} slug={projectSlug}/> : blogSlug ? <BlogDetail key={path} slug={blogSlug}/> : <Page key={path}/>}</main><Footer/></div>
}

export default function App({ initialPath }) { return <Router initialPath={initialPath}><DiscoveryProvider><Site/></DiscoveryProvider></Router> }

import './styles/light.css'
import './styles/studio.css'
import './styles/future.css'
import './styles/header.css'
import './styles/backend-ui.css'
import './styles/whatsapp.css'
import './styles/portfolio.css'
import './styles/product-gallery.css'
import './styles/clean.css'

import './styles/content.css'
import './styles/daylight.css'
import './styles/banners.css'
import './styles/devotional.css'

import './styles/gaming.css'

import './styles/portal.css'
import './styles/dark-portal.css'
import './styles/navigation.css'
import './styles/player-stage.css'
import './styles/sidebar-restored.css'

import './styles/theme.css'

import './styles/game-discovery.css'
