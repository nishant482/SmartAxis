import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { androidGames,browserGames } from '../src/data/games.js'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:5173'
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu']})
const errors=[]
let page
async function freshPage(){const context=await browser.newContext({colorScheme:'dark'});const next=await context.newPage();next.on('pageerror',error=>errors.push(error.message));return next}
try{
 for(const width of [1440,768,390,320]){
  page=await freshPage()
  await page.setViewportSize({width,height:900})
  for(const route of ['/','/games','/play','/play/fruit-merge','/play/fruit-rush','/play/emoji-quiz','/play/block-blast','/play/color-dots','/play/knife-hit','/play/blockade','/play/puzzle-games','/play/board-games','/play/fruit-games','/play/emoji-games','/play/arcade-games','/play/chess','/play/water-sort','/play/fruit-merge-drop','/play/emoji-match','/play/hole-in','/play/roll-dice','/about','/contact','/privacy']){
   await page.goto(base+route,{waitUntil:'domcontentloaded'})
   await page.locator('h1').waitFor()
   assert.equal(await page.locator('h1').count(),1,route)
   assert.equal(await page.locator('.gaming-site').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(246, 247, 251)','default light theme on '+route)
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,route+' overflow at '+width)
   assert.equal(await page.locator('header.gaming-header a[href="/websites"]').count(),0)
   if(browserGames.some(game=>game.playPath===route)){
    const stage=await page.locator('.wide-stage').boundingBox()
    assert.equal(await page.locator('.play-next').count(),1,'recommendations beside the player')
    assert.equal(await page.locator('.player-help').getAttribute('open'),null,'instructions stay collapsed')
    if(width>=1100){assert.ok(stage.width/stage.height>=16/9-.01,'wide desktop stage');assert.ok(stage.height<=640,'desktop player height is capped')}
    if(width<=390&&await page.locator('.wide-stage.is-portrait,.wide-stage.is-mobile-portrait').count())assert.ok(Math.abs(stage.width/stage.height-9/16)<.02,'mobile portrait game retains its ratio')
   }
   const cardLayoutErrors=await page.locator('.game-card').evaluateAll(cards=>cards.flatMap(card=>{
    const logo=card.querySelector('.portal-title-logo'),title=card.querySelector('h3')
    const errors=[]
    if(card.querySelectorAll('.game-art img').length!==1)errors.push('thumbnail must have one image')
    if(!logo||!title||!logo.closest('.game-card-copy'))errors.push('logo missing beside title')
    else if(logo.getBoundingClientRect().right>title.getBoundingClientRect().left+1)errors.push('logo is not left of title')
    return errors
   }))
   assert.deepEqual(cardLayoutErrors,[],route+' card layout at '+width)
   for(const image of await page.locator('.game-art .game-cover').all()){
    assert.equal(await image.evaluate(el=>getComputedStyle(el).objectFit),'contain','complete artwork at '+width)
    assert.equal(await image.evaluate(el=>getComputedStyle(el).transform),'none','no zoom crop at '+width)
   }

  }
  await page.goto(base+'/games',{waitUntil:'domcontentloaded'})
  assert.equal(await page.locator('.game-card').count(),androidGames.length)
  assert.equal(await page.locator('.game-filters').count(),0,'no genre categories above the games')
  assert.equal(await page.locator('.portal-page-heading').count(),0,'no large catalogue intro')
  assert.ok((await page.locator('.game-card').evaluateAll(cards=>cards.map(card=>card.href))).every(href=>href.startsWith('https://play.google.com/store/apps/details?id=')),'store cards open Google Play even when a browser version exists')
  await page.getByRole('navigation',{name:'Game platform'}).getByRole('link',{name:'Offline Games',exact:true}).click()
  assert.equal(await page.locator('.game-card').count(),browserGames.length)
  assert.ok((await page.locator('.game-card').evaluateAll(cards=>cards.map(card=>card.getAttribute('href')))).every(href=>href.startsWith('/play/')),'online cards open their own browser players')
  await page.getByRole('navigation',{name:'Game platform'}).getByRole('link',{name:'Play Store Games',exact:true}).click()
  await page.getByRole('searchbox',{name:'Search games'}).fill('not-an-existing-game')
  assert.equal(await page.locator('.game-card').count(),0)
  await page.getByRole('button',{name:'Clear search',exact:true}).click()
  assert.equal(await page.locator('.game-card').count(),androidGames.length)
  if(width>760){
   assert.equal(await page.locator('.icon-sidebar').evaluate(el=>el.getBoundingClientRect().width),224)
   assert.equal(await page.locator('.icon-sidebar').evaluate(el=>el.getBoundingClientRect().width),224)
   await page.getByRole('button',{name:'Collapse sidebar',exact:true}).click()
   assert.equal(await page.locator('.icon-sidebar').evaluate(el=>el.getBoundingClientRect().width),84)
   await page.getByRole('button',{name:'Expand sidebar',exact:true}).click()
   assert.equal(await page.locator('.icon-sidebar').evaluate(el=>el.getBoundingClientRect().width),224)
   assert.equal(await page.evaluate(()=>document.body.style.overflow),'','desktop collapse does not lock scrolling')
   await page.keyboard.press('Escape')
  }
  if(width===1440||width===390){
   await page.getByRole('button',{name:'Switch to dark theme',exact:true}).click()
   assert.equal(await page.locator('html').getAttribute('data-theme'),'dark')
   await page.reload({waitUntil:'domcontentloaded'})
   assert.equal(await page.locator('html').getAttribute('data-theme'),'dark','dark preference survives reload')
   assert.equal(await page.locator('.gaming-site').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(16, 16, 24)')
   await page.getByRole('button',{name:'Switch to light theme',exact:true}).click()
   await page.reload({waitUntil:'domcontentloaded'})
   assert.equal(await page.locator('html').getAttribute('data-theme'),'light','light preference survives reload')
   await page.screenshot({path:'qa/light-'+width+'.png',fullPage:true})
  }
  if(width<=390){
   const columns=await page.locator('.gaming-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)
   assert.equal(columns,3)
   await page.getByRole('button',{name:'Open menu',exact:true}).click()
   assert.equal(await page.getByRole('button',{name:'Close menu',exact:true}).getAttribute('aria-expanded'),'true')
   await page.keyboard.press('Escape')
   assert.equal(await page.getByRole('button',{name:'Open menu',exact:true}).getAttribute('aria-expanded'),'false')
  }
  await page.context().close()
 }
 page=await freshPage()
 await page.setViewportSize({width:1440,height:1000})
 await page.goto(base+'/',{waitUntil:'domcontentloaded'})
 await page.getByRole('searchbox',{name:'Search games'}).fill('Chess')
 assert.equal(await page.locator('.portal-featured').count(),0,'home has no promotional banner')
 assert.equal(await page.locator('.game-card').count(),1)
 await page.getByRole('button',{name:'Show all games',exact:true}).click()
 assert.equal(await page.locator('.game-card').count(),browserGames.length,'clear filter exposes every playable game')
 await page.getByRole('searchbox',{name:'Search games'}).fill('Chess')
 await page.getByRole('navigation',{name:'Game platform'}).getByRole('link',{name:'Offline Games',exact:true}).click()
 assert.equal(await page.locator('.game-card').count(),browserGames.length,'platform tabs clear a stale search')
 await page.getByRole('searchbox',{name:'Search games'}).fill('Chess')
 await page.getByRole('link',{name:'SmartXApp Studio home',exact:true}).click()
 assert.equal(await page.locator('.game-card').count(),browserGames.length,'logo navigation restores the complete home catalogue')
 assert.equal(await page.locator('.game-card').first().getAttribute('href'),'/play/blockade')
 await page.getByRole('searchbox',{name:'Search games'}).fill('')
 await page.getByRole('link',{name:'Player support',exact:true}).click()
 await page.getByRole('searchbox',{name:'Search games'}).fill('water')
 await page.getByRole('searchbox',{name:'Search games'}).press('Enter')
 await page.waitForURL('**/games')
 assert.equal(await page.locator('.game-card').count(),1,'header search works from support')
 await page.setViewportSize({width:1440,height:1000})
 await page.goto(base+'/play/fruit-merge',{waitUntil:'domcontentloaded'})
 assert.equal(await page.locator('iframe').count(),0,'game files load only after player chooses to play')
 await page.getByRole('button',{name:'Play Fruit Merge',exact:true}).click()
 const game=page.frameLocator('iframe')
 await game.locator('flutter-view').waitFor({timeout:60000})
 await game.locator('#game-startup').waitFor({state:'detached',timeout:60000})
 await game.locator('flt-semantics-placeholder').evaluateAll(els=>els.forEach(el=>el.click()))
 await page.locator('.stage-frame.is-ready').waitFor({timeout:60000})
 await page.getByRole('button',{name:'Wide view',exact:true}).click()
 assert.equal(await page.locator('.wide-player-page.is-theater').count(),1)
 await page.getByRole('button',{name:'Close game',exact:true}).click()
 assert.equal(await page.locator('iframe').count(),0,'closing stops and unloads the game')
 await page.goto(base+'/',{waitUntil:'domcontentloaded'})
 await page.getByRole('link',{name:'Browse Fruit games',exact:true}).click()
 assert.ok(await page.locator('.game-card').count()>=3,'fruit shortcut finds the new fruit games')
 await page.getByRole('link',{name:'Browse Emoji games',exact:true}).click()
 assert.equal(await page.locator('.game-card').count(),2,'both emoji browser games appear')
 await page.getByRole('link',{name:'Home',exact:true}).click()
 await page.screenshot({path:'qa/dark-1600.png',fullPage:true})
 await page.locator('.game-card[href="/play/fruit-merge"]').click()
 await page.locator('iframe').waitFor({timeout:15000})
 await page.locator('.stage-frame.is-ready').waitFor({timeout:60000})
 await page.screenshot({path:'qa/new-player-desktop.png',fullPage:true})
 await page.goto(base+'/',{waitUntil:'domcontentloaded'})
 await page.locator('.game-card[href="/play/block-blast"]').click()
 await page.locator('.stage-frame.is-ready').waitFor({timeout:60000})
 const bounds=await page.locator('.wide-stage').boundingBox(),runtime=await page.locator('.fixed-viewport-frame').boundingBox()
 assert.ok(runtime.x>=bounds.x-1&&runtime.y>=bounds.y-1&&runtime.x+runtime.width<=bounds.x+bounds.width+1&&runtime.y+runtime.height<=bounds.y+bounds.height+1,'the full original game viewport fits in the desktop stage')
 assert.equal(await page.locator('iframe').evaluate(el=>el.contentWindow.innerWidth),390,'original block tray retains a usable layout width')
 assert.deepEqual(errors,[])
 console.log('Gaming browser checks passed: 4 widths, 24 routes, default light theme, persistent light/dark toggle, single-image cards, two platform tabs and correct destinations, restored text sidebar, search, 3 mobile columns, menu and real game launch.')
}finally{await browser.close()}
