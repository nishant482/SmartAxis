import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gameCollections,gamesForCatalogue} from '../src/data/game-collections.js'
import {browserGames} from '../src/data/games.js'
import {gameGuides} from '../src/data/game-guides.js'
import {siteUrl} from '../src/lib/seo.js'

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
