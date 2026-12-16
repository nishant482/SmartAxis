import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import sharp from 'sharp'
import {playingGuides} from '../src/data/playing-guides.js'
import {browserGames} from '../src/data/games.js'
import {siteUrl} from '../src/lib/seo.js'

test('guides are complete crawlable articles connected to real playable games',async()=>{
 const sitemap=await readFile('dist/sitemap-pages.xml','utf8'),hub=await readFile('dist/guides.html','utf8')
 for(const guide of playingGuides){
  const html=await readFile('dist'+guide.path+'.html','utf8'),game=browserGames.find(game=>game.id===guide.gameId)
  assert.ok(hub.includes('href="'+guide.path+'"'))
  assert.ok(sitemap.includes('<loc>'+siteUrl+guide.path+'</loc><lastmod>'+guide.modified+'</lastmod>'))
  assert.ok(html.includes('href="'+game.playPath+'"'))
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1)
  const graph=JSON.parse(html.match(/<script id="structured-data" type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
  const article=graph.find(item=>item['@type']==='Article')
  assert.equal(article.headline,guide.title);assert.equal(article.datePublished,guide.published)
  assert.equal(article.dateModified,guide.modified);assert.ok(graph.find(item=>item['@type']==='BreadcrumbList'))
  for(const [i,section] of guide.sections.entries()){
   assert.ok(html.includes('id="guide-section-'+i+'"'))
   assert.ok(html.includes('href="#guide-section-'+i+'"'))
   assert.ok(html.includes(section.heading))
  }
 }
})
test('responsive artwork files exist with correct widths and preserved proportions',async()=>{
 const manifest=JSON.parse(await readFile('src/data/game-art.json','utf8'))
 for(const [source,art] of Object.entries(manifest)){
  const original=await sharp('public'+source).metadata()
  for(const variant of art.srcSet.split(', ')){
   const [url,width]=variant.split(' '),actual=await sharp('public'+url).metadata()
   assert.equal(actual.width,parseInt(width,10),url)
   assert.ok(Math.abs(actual.width/actual.height-original.width/original.height)<.03,url+' preserves artwork proportions')
  }
 }
 const html=await readFile('dist/index.html','utf8')
 assert.ok(html.includes('srcSet="/games/responsive/')||html.includes('srcset="/games/responsive/'))
})
test('font assets are same-origin WOFF2 with preload and included licenses',async()=>{
 const html=await readFile('dist/index.html','utf8')
 assert.ok(!html.includes('fonts.googleapis.com'))
 const urls=[...html.matchAll(/rel="preload" href="(\/fonts\/[^"]+)" as="font"/g)].map(m=>m[1])
 assert.equal(urls.length,2)
 for(const url of urls)assert.equal((await readFile('public'+url)).subarray(0,4).toString(),'wOF2')
 for(const name of ['dm-sans','manrope'])assert.match(await readFile('public/fonts/'+name+'-OFL.txt','utf8'),/SIL OPEN FONT LICENSE/)
})
