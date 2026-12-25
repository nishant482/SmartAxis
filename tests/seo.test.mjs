import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { createApp } from '../server/app.mjs'
import { devotionalPages,bhaktiStoreUrl } from '../src/data/devotional.js'
import { pageMetadata, siteUrl,metadataFor,structuredData } from '../src/lib/seo.js'
import { androidGames,browserGames } from '../src/data/games.js'

test('browser and Android editions have matching artwork, names and breadcrumbs',()=>{
  const browser=metadataFor('/play/emoji-quiz'),store=metadataFor('/portfolio/guess-emoji')
  assert.equal(browser.image,siteUrl+'/games/emoji-quiz-feature.webp')
  assert.notEqual(browser.image,store.image)
  assert.match(browser.title,/Emoji Quiz Online - Free Emoji Word Puzzles/)
  const crumbs=structuredData('/portfolio/guess-emoji',store)['@graph'].find(item=>item['@type']==='BreadcrumbList')
  assert.equal(crumbs.itemListElement[1].item,siteUrl+'/games')
  assert.equal(crumbs.itemListElement[1].name,'Play Store Games')
})

test('prerendered routes, metadata, sitemap and crawler responses', async()=>{
  const db={collection:()=>({find:filter=>{
    assert.equal(filter.published,true)
    return {sort:()=>({limit:()=>({toArray:async()=>[{_id:'0123456789abcdef01234567'}]})})}
  }})}
  const app=createApp({getDb:async()=>db,uploadDir:path.resolve('server/uploads'),origins:[],distDir:path.resolve('dist')})
  const server=await new Promise(resolve=>{const instance=app.listen(0,'127.0.0.1',()=>resolve(instance))})
  const base=`http://127.0.0.1:${server.address().port}`
  try {
    const titles=new Set()
    for(const route of Object.keys(pageMetadata)) {
      const response=await fetch(base+route),html=await response.text()
      assert.equal(response.status,200,route)
      assert.equal((html.match(/<h1[ >]/g)||[]).length,1,route)
      assert.equal((html.match(/rel="canonical"/g)||[]).length,1,route)
      assert.ok(html.includes(`href="${metadataFor(route).canonical}"`),route)
      assert.ok(html.includes('application/ld+json'),route)
      assert.ok(!html.includes('googletagmanager.com'), 'Analytics is still unpublished')
      titles.add(html.match(/<title>(.*?)<\/title>/s)[1])
    }
    assert.equal(titles.size,Object.keys(pageMetadata).length)
    const sanatan=await (await fetch(base+'/apps/sanatan-wallpapers')).text()
    assert.ok(sanatan.includes('Sanatan Wallpapers</h1>'))
    assert.ok(sanatan.includes('SoftwareApplication'))
    assert.ok(sanatan.includes('com.sanatan.hindu.wallpapers'))
    const sitemap=await readFile('dist/sitemap-pages.xml','utf8')
    assert.ok(sitemap.includes('/games'))
    assert.ok(!sitemap.includes('/apps/sanatan-wallpapers'))
    assert.ok(sitemap.includes('/play/emoji-quiz'))
    assert.ok(!sitemap.includes('/play/magnet-shift'))
    const retired=await fetch(base+'/play/magnet-shift',{redirect:'manual'})
    assert.equal(retired.status,301)
    assert.equal(retired.headers.get('location'),'/play')
    assert.equal((await fetch(base+'/playable/engine/canvaskit/canvaskit.js')).status,200)
    assert.ok(!sitemap.includes('/websites'))
    assert.ok(!(await (await fetch(base+'/websites')).text()).includes('class="app-card'))
    const legacy=await fetch(base+'/portfolio',{redirect:'manual'})
    assert.equal(legacy.status,301)
    assert.equal(legacy.headers.get('location'),'/websites')
    for(const page of devotionalPages){
      const response=await fetch(base+page.path,{redirect:'manual'}),html=await response.text()
      assert.equal(response.status,200,page.path)
      assert.ok(html.includes(bhaktiStoreUrl),page.path)
      assert.ok(html.includes('SoftwareApplication')&&html.includes('BreadcrumbList'),page.path)
      assert.ok(!sitemap.includes(page.path),'legacy devotional URLs stay accessible without entering the gaming sitemap')
      assert.ok(!html.includes('noindex, follow'),page.path)
    }
    for(const filename of ['googlead15a3ab7be7ceed.html','google14fccd8fe753ec91.html']){
      const verification=await fetch(base+'/'+filename,{redirect:'manual'})
      assert.equal(verification.status,200)
      assert.equal(await verification.text(),await readFile('public/'+filename,'utf8'))
    }
    assert.match(await (await fetch(base+'/apps/games')).text(),/ItemList/)
    for(const route of ['/games','/play','/play/emoji-quiz']){
      const response=await fetch(base+route,{redirect:'manual'})
      assert.equal(response.status,200,route)
      const html=await response.text()
      if(route==='/games'){
        assert.ok(!html.includes('MAGNET SHIFT'),'browser-only games stay out of the store collection')
        for(const game of androidGames)assert.ok(html.includes(game.link),game.title+' has a direct store link')
      }else assert.ok(html.includes('Emoji Quiz'),route)
      if(route==='/games'||route==='/play'){
        const schema=JSON.parse(html.match(/<script id="structured-data" type="application\/ld\+json">(.*?)<\/script>/s)[1])
        assert.equal(schema['@graph'].find(item=>item['@type']==='ItemList').itemListElement.length,route==='/play'?browserGames.length:androidGames.length)
      }
      if(route==='/play/emoji-quiz')assert.ok(html.includes('VideoGame'))
    }
    const game=await fetch(base+'/playable/emoji-quiz/index.html')
    assert.equal(game.status,200)
    assert.equal(game.headers.get('x-robots-tag'),'noindex, follow')
    assert.ok((await game.text()).includes('<base href="/playable/emoji-quiz/">'))
    const admin=await fetch(base+'/admin/projects')
    assert.equal(admin.status,200)
    assert.equal(admin.headers.get('x-robots-tag'),'noindex, nofollow')
    assert.match(await admin.text(),/<meta name="robots" content="noindex, nofollow"/)
    for(const route of ['/admin','/admin/games','/admin/visitors','/admin/google']){
      const response=await fetch(base+route),html=await response.text()
      assert.equal(response.status,200,route)
      assert.match(html,/<title>Admin Panel \| SmartAxis<\/title>/)
      assert.match(html,/<meta name="robots" content="noindex, nofollow"/)
      assert.ok(!html.includes('rel="canonical"'),route+' does not inherit a homepage canonical')
    }
    assert.equal((await fetch(base+'/not-a-real-page')).status,404)
    assert.equal((await fetch(base+'/services/not-a-service')).status,404)
    assert.ok((await (await fetch(base+'/sitemap-projects.xml')).text()).includes('0123456789abcdef01234567'))
    assert.ok(!(await readFile('dist/sitemap-pages.xml','utf8')).includes('/services/web-development'))
    assert.equal((await fetch(base+'/social-card.png')).status,200)
  } finally { await new Promise(resolve=>server.close(resolve)) }
})


test('Vercel serves prerendered project HTML before the dynamic shell', async()=>{
  const config=JSON.parse(await readFile('vercel.json','utf8'))
  assert.equal(config.rewrites.find(rule=>rule.source==='/admin/:path*')?.destination,'/admin-shell.html')
  const fallback=config.rewrites.findIndex(rule=>rule.source==='/portfolio/:id')
  assert.ok(fallback>=0)
  for(const route of Object.keys(pageMetadata).filter(route=>route.startsWith('/portfolio/'))){
    const index=config.rewrites.findIndex(rule=>rule.source===route)
    assert.ok(index>=0&&index<fallback,route+' must be served before the shell fallback')
    assert.equal(config.rewrites[index].destination,route+'.html')
    const html=await readFile('dist'+route+'.html','utf8')
    assert.match(html,/<h1[ >]/)
    assert.ok(html.includes('BreadcrumbList'),route)
    assert.ok(html.includes('href="'+siteUrl+route+'"'),route)
  }
  const hostRedirects=config.redirects.filter(rule=>rule.has?.some(condition=>condition.type==='host'))
  assert.equal(hostRedirects.length,1)
  assert.equal(hostRedirects[0].has[0].value,'smartaxis-studio.vercel.app')
  assert.equal(hostRedirects[0].destination,siteUrl+'/:path*')
  assert.equal(hostRedirects[0].permanent,true)
  const privacy=(await readFile('dist/privacy.html','utf8')).replace(/<!--.*?-->/gs,'')
  assert.ok(privacy.includes('Last Updated: December 23, 2026'))
  assert.ok(privacy.includes('ayush501garg@gmail.com'))
  assert.ok(privacy.includes('14. Contact Us'))
})
