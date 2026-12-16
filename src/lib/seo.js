import { studioGames,androidGames,browserGames } from '../data/games.js'
import {gameCollections,gamesForCatalogue} from '../data/game-collections.js'
import {gameGuides} from '../data/game-guides.js'
import {playingGuides} from '../data/playing-guides.js'
import { services } from '../data/site.js'
import { portfolio } from '../data/portfolio.js'
import { devotionalPages,bhaktiStoreUrl } from '../data/devotional.js'

export const siteUrl = 'https://smartxapp-studio.vercel.app'
export const pageMetadata = {
  '/': ['Free Online Games - No Download | SmartXApp Studio', 'Play free online games in your browser on mobile or PC. Try Chess, Blockade, Water Sort, Block Blast, fruit merge and emoji puzzles. No app download needed.'],
  '/games': ['Android Games - Puzzle, Board & Arcade | SmartXApp Studio', 'Browse Android puzzle, arcade, merge and board games by SmartXApp Studio. Open the official Google Play listings directly from the collection.'],
  '/play': ['Free Browser Games for PC & Mobile | SmartXApp Studio', 'Play browser games for PC and mobile without installing an app. Choose puzzle, strategy, board and arcade games with mouse or touch controls.'],
  '/services': ['Web & App Development Services in India | SmartXApp Studio', 'Explore SmartXApp Studio services for businesses in India: websites, mobile apps, UI/UX design, e-commerce, SaaS, custom software and API integrations.'],
  '/solutions': ['Digital Solutions for Your Business | SmartXApp Studio', 'Discover web, mobile and software solutions from SmartXApp Studio, designed around your business workflows, customers and growth plans.'],
  '/websites': ['Website Development Portfolio | SmartXApp Studio', 'Explore business websites, online stores and web platforms designed and developed by SmartXApp Studio.'],
  '/apps/sanatan-wallpapers': ['Sanatan Wallpapers: Hindu Devotional Android App | SmartXApp Studio', 'Discover Sanatan Wallpaper: Hindu Gods, an Android devotional wallpaper app. Preview official screenshots and download from Google Play.'],
  '/apps': ['Android & Browser Game Collection | SmartXApp Studio', 'Browse puzzle, merge, arcade and board games by SmartXApp Studio. Find Google Play downloads and play our browser games.'],
  '/blogs': ['Blogs & Guides by Category | SmartXApp Studio', 'Read articles about Sanatan bhakti and devotional content, games, study material and studio updates.'],
  '/about': ['About SmartXApp Studio | Independent Game Studio', 'Meet SmartXApp Studio, an independent game studio creating colourful puzzles, casual games and browser adventures for everyday play.'],
  '/contact': ['Player Support & Contact | SmartXApp Studio', 'Contact SmartXApp Studio for game support, bug reports, privacy requests and enquiries. Get help with our browser and Android games.'],
  '/privacy': ['Privacy Policy | SmartXApp Studio', 'Read the SmartXApp Studio privacy policy for Google Play apps, games and wallpapers, including data use, advertising, permissions and privacy requests.'],
  '/terms': ['Website & Game Information | SmartXApp Studio', 'Information about using SmartXApp Studio games, browser progress, Google Play links and player support.'],
}
for(const game of browserGames){const guide=gameGuides[game.slug||game.id],title=game.browserTitle||game.title;pageMetadata[game.playPath]=[guide?guide.title+' | SmartXApp Studio':`Play ${title} Online Free | SmartXApp Studio`,guide?.description||game.instructions]}
for(const topic of gameCollections)pageMetadata[topic.path]=[topic.heading+' - No Download | SmartXApp Studio',topic.description]
pageMetadata['/guides']=['Game Guides: Chess, Blockade, Water Sort & Fruit | SmartXApp Studio','Learn how to play our browser games. Read Chess, Blockade strategy, Water Sort and fruit game guides, then open the matching free game.']
for(const guide of playingGuides)pageMetadata[guide.path]=[guide.seoTitle+' | SmartXApp Studio',guide.description]
for(const page of devotionalPages)pageMetadata[page.path]=[page.seoTitle,page.description]
pageMetadata['/apps/games']=['Android Puzzle & Casual Games | SmartXApp Studio','Explore official Android puzzle, emoji, fruit merge, arcade and board games by SmartXApp Studio. Visit Google Play to download each game.']
for (const service of services) pageMetadata[`/services/${service.slug}`] = [`${service.title} Services in India | SmartXApp Studio`, service.detail]
for (const project of portfolio.filter(project=>project.id!=='sanatan-bhakti')) pageMetadata[`/portfolio/${project.id}`] = [`${project.displayTitle||project.title} | SmartXApp Studio`,project.summary||project.description]
pageMetadata['/portfolio/fruit-drop'][0]='Fruit Drop: Juicy Merge Blast | SmartXApp Studio'
pageMetadata['/portfolio/fruit-merge-drop'][0]='Fruit Drop: Fruit Merge Puzzles | SmartXApp Studio'
pageMetadata['/portfolio/arrow-blast'][0]='Arrow Puzzle: Arrow Blast | SmartXApp Studio'

export function metadataFor(path) {
  const info = pageMetadata[path]
  const game=browserGames.find(game=>game.playPath===path)
  const guide=playingGuides.find(guide=>guide.path===path)
  const guideGame=guide&&browserGames.find(game=>game.id===guide.gameId)
  const androidGame=androidGames.find(game=>path==='/portfolio/'+game.id)
  const imageGame=game||guideGame
  const image=imageGame?siteUrl+(imageGame.browserFeatureGraphic||imageGame.featureGraphic||imageGame.image):androidGame?siteUrl+androidGame.featureGraphic:siteUrl+'/social-card.png'
  if(path==='/apps'||path==='/apps/games')return {...metadataFor('/games'),title:info[0],description:info[1]}
  if(path==='/portfolio')return {...metadataFor('/websites'),canonical:siteUrl+'/websites'}
  if(/^\/portfolio\/[a-f\d]{24}$/i.test(path))return {title:'Project Details | SmartXApp Studio',description:'Explore this SmartXApp Studio project, its design and development details, and the live project link.',canonical:siteUrl+path,noindex:false}
  if(/^\/blogs\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path))return {title:'Article | SmartXApp Studio Blog',description:'Articles and updates from SmartXApp Studio.',canonical:siteUrl+path,noindex:false}
  return {image,title: info?.[0] || (path.startsWith('/admin') ? 'Admin | SmartXApp Studio' : 'Page not found | SmartXApp Studio'), description:info?.[1] || 'SmartXApp Studio website.', canonical:siteUrl+(path==='/'?'':path), noindex:!info}
}
export function structuredData(path, metadata) {
  const guide=playingGuides.find(guide=>guide.path===path)
  const collection=gameCollections.find(topic=>topic.path===path)
  const organization = {'@type':'Organization','@id':`${siteUrl}/#organization`,name:'SmartXApp Studio',url:siteUrl,logo:`${siteUrl}/favicon.svg`,sameAs:['https://play.google.com/store/apps/developer?id=SmartAxis']}
  const graph = [organization, {'@type':'WebSite','@id':`${siteUrl}/#website`,name:'SmartXApp Studio',url:siteUrl,publisher:{'@id':organization['@id']}}, {'@type':'WebPage','@id':`${metadata.canonical}#page`,url:metadata.canonical,name:metadata.title,description:metadata.description,isPartOf:{'@id':`${siteUrl}/#website`}}]
  if(guide){graph[2].mainEntity={'@id':metadata.canonical+'#article'};graph.push({'@type':'Article','@id':metadata.canonical+'#article',headline:guide.title,description:guide.description,image:metadata.image,datePublished:guide.published,dateModified:guide.modified,inLanguage:'en',author:{'@id':organization['@id']},publisher:{'@id':organization['@id']},mainEntityOfPage:{'@id':graph[2]['@id']}})}
  if(path==='/guides'){graph[2]['@type']='CollectionPage';graph.push({'@type':'ItemList',name:'SmartXApp Studio game guides',itemListElement:playingGuides.map((guide,index)=>({'@type':'ListItem',position:index+1,name:guide.title,url:siteUrl+guide.path}))})}
  const service=services.find(value=>path===`/services/${value.slug}`)
  if(service)graph.push({'@type':'Service',name:service.title,description:service.detail,url:metadata.canonical,areaServed:{'@type':'Country',name:'India'},provider:{'@id':organization['@id']}})
  if(path==='/apps/sanatan-wallpapers')graph.push({'@type':'SoftwareApplication',name:'Sanatan Wallpaper: Hindu Gods',operatingSystem:'Android',applicationCategory:'LifestyleApplication',url:metadata.canonical,installUrl:'https://play.google.com/store/apps/details?id=com.sanatan.hindu.wallpapers',image:siteUrl+'/portfolio/apps/sanatan-wallpaper.webp',publisher:{'@id':organization['@id']}})
  const devotional=devotionalPages.find(page=>page.path===path)
  if(devotional){
    const appId=siteUrl+'/apps/sanatan-bhakti#app'
    graph.push({'@type':'SoftwareApplication','@id':appId,name:'Sanatan Wallpaper',operatingSystem:'Android',applicationCategory:'LifestyleApplication',url:siteUrl+'/apps/sanatan-bhakti',installUrl:bhaktiStoreUrl,image:siteUrl+'/portfolio/apps/sanatan-bhakti.webp',publisher:{'@id':organization['@id']}})
    graph[2].about={'@id':appId}
    const crumbs=[['Home','/'],['Apps','/apps'],['Sanatan Wallpaper','/apps/sanatan-bhakti']]
    if(path!=='/apps/sanatan-bhakti')crumbs.push([devotional.title,path])
    graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,url],index)=>({'@type':'ListItem',position:index+1,name,item:siteUrl+url}))})
  }
  if(path==='/apps/games')graph.push({'@type':'ItemList',name:'Android games by SmartXApp Studio',itemListElement:androidGames.filter(app=>app.genre==='Games').map((app,index)=>({'@type':'ListItem',position:index+1,name:app.title,url:app.link}))})
  if(['/games','/play','/'].includes(path)||collection){const games=gamesForCatalogue({androidOnly:path==='/games',onlineOnly:path!=='/games',collection});graph[2].inLanguage='en';graph.push({'@type':'ItemList',name:collection?.heading||(path==='/games'?'Google Play games by SmartXApp Studio':'Browser games by SmartXApp Studio'),itemListElement:games.map((game,index)=>({'@type':'ListItem',position:index+1,name:path==='/games'?game.title:game.browserTitle||game.title,url:path==='/games'?game.link:siteUrl+game.playPath}))})}
  const androidGame=androidGames.find(game=>path==='/portfolio/'+game.id)
  if(androidGame)graph.push({'@type':'SoftwareApplication',name:androidGame.title,operatingSystem:'Android',applicationCategory:androidGame.genre==='Games'?'GameApplication':'LifestyleApplication',url:metadata.canonical,installUrl:androidGame.link,image:siteUrl+androidGame.image,publisher:{'@id':organization['@id']}})
  const browserGame=browserGames.find(game=>game.playPath===path)
  if(browserGame){graph[2].inLanguage='en';graph[2].mainEntity={'@id':metadata.canonical+'#game'};graph.push({'@type':'VideoGame','@id':metadata.canonical+'#game',name:browserGame.browserTitle||browserGame.title,url:metadata.canonical,image:siteUrl+(browserGame.browserFeatureGraphic||browserGame.featureGraphic||browserGame.image),description:metadata.description,genre:[browserGame.category],gamePlatform:'Web browser',inLanguage:'en',isAccessibleForFree:true,publisher:{'@id':organization['@id']}})}
  if(!devotional){
    const project=portfolio.find(project=>path===`/portfolio/${project.id}`)
    const crumbs=[['Home','/']]
    if(service)crumbs.push(['Services','/services'],[service.title,path])
    else if(androidGame)crumbs.push(['Play Store Games','/games'],[androidGame.title,path])
    else if(project)crumbs.push([project.category==='Mobile apps'?'Apps':'Websites',project.category==='Mobile apps'?'/apps':'/websites'],[project.displayTitle||project.title,path])
    else if(browserGame)crumbs.push(['Play online','/play'],[browserGame.browserTitle||browserGame.title,path])
    else if(collection)crumbs.push(['Play online','/play'],[collection.label,path])
    else if(guide)crumbs.push(['Game guides','/guides'],[guide.title,path])
    else if(path==='/apps/games')crumbs.push(['Apps','/apps'],['Games',path])
    else if(path!=='/'&&pageMetadata[path])crumbs.push([metadata.title.split(' | ')[0],path])
    if(crumbs.length>1)graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,url],index)=>({'@type':'ListItem',position:index+1,name,item:siteUrl+(url==='/'?'':url)}))})
  }
  if(path==='/privacy'){
    graph[2].dateModified='2026-12-16'
    graph[2].about={'@id':organization['@id']}
  }
  return {'@context':'https://schema.org','@graph':graph}
}
export function updateMetadata(path, overrides={}) {
  const metadata={...metadataFor(path),...overrides}
  document.title=metadata.title
  const set=(selector,attributes)=>{
    let element=document.head.querySelector(selector)
    if(!element){element=document.createElement(selector.startsWith('link')?'link':'meta');document.head.appendChild(element)}
    Object.entries(attributes).forEach(([key,value])=>element.setAttribute(key,value))
  }
  set('meta[name="description"]',{name:'description',content:metadata.description})
  const adminPage=path==='/admin'||path.startsWith('/admin/')
  set('meta[name="robots"]',{name:'robots',content:metadata.noindex?(adminPage?'noindex, nofollow':'noindex, follow'):'index, follow, max-image-preview:large'})
  set('link[rel="canonical"]',{rel:'canonical',href:metadata.canonical})
  for(const [key,value] of Object.entries({title:metadata.title,description:metadata.description,url:metadata.canonical,type:'website',site_name:'SmartXApp Studio',image:metadata.image||`${siteUrl}/social-card.png`}))set(`meta[property="og:${key}"]`,{property:`og:${key}`,content:value})
  for(const [key,value] of Object.entries({card:'summary_large_image',title:metadata.title,description:metadata.description,image:metadata.image||`${siteUrl}/social-card.png`}))set(`meta[name="twitter:${key}"]`,{name:`twitter:${key}`,content:value})
  let schema=document.getElementById('structured-data')
  if(!schema){schema=document.createElement('script');schema.id='structured-data';schema.type='application/ld+json';document.head.appendChild(schema)}
  schema.textContent=JSON.stringify(structuredData(path,metadata))
}

// Keep the discovery sitemap focused on the active gaming site. Legacy app
// and client portfolio URLs remain available for existing external links.
export const gamingSitemapRoutes=Object.keys(pageMetadata).filter(route=>['/','/games','/play','/about','/contact','/privacy','/terms','/guides'].includes(route)||playingGuides.some(guide=>guide.path===route)||gameCollections.some(topic=>route===topic.path)||browserGames.some(game=>route===game.playPath)||studioGames.some(game=>route==='/portfolio/'+game.id))
