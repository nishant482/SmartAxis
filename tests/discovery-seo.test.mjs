import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gameCollections,gamesForCatalogue} from '../src/data/game-collections.js'
import {browserGames,androidGames} from '../src/data/games.js'
import {gameGuides} from '../src/data/game-guides.js'
import {gameSearchContent} from '../src/data/game-search-content.js'
import {siteUrl,metadataFor} from '../src/lib/seo.js'

test('Blockade is the first of thirteen playable games and maps to its original Android identity',()=>{
 const games=gamesForCatalogue({onlineOnly:true})
 assert.equal(games.length,13)
 assert.equal(games[0].playPath,'/play/blockade')
 assert.equal(games[0].packageId,'com.blockade.board.game')
 assert.equal(gamesForCatalogue({androidOnly:true}).length,29)
 const board=gamesForCatalogue({onlineOnly:true,collection:gameCollections.find(topic=>topic.slug==='board-games')})
 assert.ok(board.some(game=>game.id==='blockade-board'))
 assert.ok(board.some(game=>game.id==='chess'))
 assert.ok(board.every(game=>game.online))
})

test('crawlable English collections show exactly the games represented in their structured lists',async()=>{
 const sitemap=await readFile('dist/sitemap-pages.xml','utf8')
 for(const topic of gameCollections){
  const html=await readFile('dist'+topic.path+'.html','utf8')
  const links=[...html.matchAll(/href="(\/play\/[^"]+)"[^>]*class="game-card /g)].map(m=>siteUrl+m[1])
  const schema=JSON.parse(html.match(/<script id="structured-data" type="application\/ld\+json">(.*?)<\/script>/s)[1])
  assert.ok(links.length>0,topic.path)
  assert.deepEqual(schema['@graph'].find(item=>item['@type']==='ItemList').itemListElement.map(item=>item.url),links)
  assert.ok(html.includes(topic.intro.split('.')[0]))
  assert.ok(sitemap.includes(siteUrl+topic.path))
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1)
  assert.ok(html.includes('href="'+siteUrl+topic.path+'"'))
 }
})

test('every playable game has original English guidance in the initial HTML',async()=>{
 for(const game of browserGames){
  const guide=gameGuides[game.slug||game.id]
  assert.ok(guide,game.playPath)
  const html=(await readFile('dist'+game.playPath+'.html','utf8')).replace(/<!--[\s\S]*?-->/g,'')
  assert.ok(html.includes('About '+(game.browserTitle||game.title)),game.playPath)
  assert.ok(html.includes('Playing tips'),game.playPath)
  assert.ok(html.includes('Related game collections'),game.playPath)
  assert.ok(html.includes('inLanguage":"en"'),game.playPath)
 }
})

test('catalogue aliases consistently identify the primary Android catalogue',async()=>{
 for(const route of ['/apps','/apps/games']){
  assert.equal(metadataFor(route).canonical,siteUrl+'/games')
  const html=await readFile('dist'+route+'.html','utf8')
  assert.ok(html.includes('rel="canonical" href="'+siteUrl+'/games"'))
  assert.ok(html.includes('property="og:url" content="'+siteUrl+'/games"'))
 }
})

test('game information is discoverable through real internal links in the initial HTML',async()=>{
 const directory=await readFile('dist/games.html','utf8')
 for(const game of androidGames){
  assert.ok(directory.includes('href="/portfolio/'+game.id+'"'),game.id+' is linked from the Android catalogue')
  const html=await readFile('dist/portfolio/'+game.id+'.html','utf8')
  assert.ok(html.includes(game.link),game.id+' keeps its official store link')
  const browser=browserGames.find(item=>item.id===game.id)
  if(browser){
   assert.ok(html.includes('href="'+browser.playPath+'"'),game.id+' links back to the browser player')
   const player=await readFile('dist'+browser.playPath+'.html','utf8')
   assert.ok(player.includes('href="/portfolio/'+game.id+'"'),game.id+' links to its Android information')
  }
 }
})

test('homepage editorial introduction differs from the full browser catalogue',async()=>{
 const home=await readFile('dist/index.html','utf8'),catalogue=await readFile('dist/play.html','utf8')
 assert.ok(home.includes('Play free online games without downloading'))
 assert.ok(!catalogue.includes('Play free online games without downloading'))
 assert.ok(home.includes('href="/play/blockade"'))
 assert.ok(home.includes('href="/games"'))
})

test('priority keyword targets match playable games and visible player guidance',async()=>{
 for(const [slug,content] of Object.entries(gameSearchContent)){
  const game=browserGames.find(game=>(game.slug||game.id)===slug)
  assert.ok(game,'Keyword target has a playable edition: '+slug)
  const meta=metadataFor(game.playPath),html=await readFile('dist'+game.playPath+'.html','utf8')
  assert.equal(meta.title,content.title+' | SmartXApp Studio')
  assert.equal(meta.description,content.description)
  for(const [question] of content.faqs)assert.ok(html.includes(question),'Player question appears in initial HTML: '+question)
  for(const [target,label] of content.related){
   assert.ok(html.includes('href="'+target+'"'))
   assert.ok(html.includes(label))
  }
 }
 const chess=await readFile('dist/play/chess.html','utf8'),blockade=await readFile('dist/play/blockade.html','utf8')
 assert.ok(chess.includes('local two-player'))
 assert.ok(blockade.includes('does not offer remote online matchmaking'))
})
