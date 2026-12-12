import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { studioGames } from '../src/data/games.js'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:5173'
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu']})
const errors=[]
const page=await browser.newPage()
page.on('pageerror',error=>errors.push(error.message))
try{
 for(const width of [1440,768,390,320]){
  await page.setViewportSize({width,height:900})
  for(const route of ['/','/games','/play','/play/magnet-shift','/about','/contact']){
   await page.goto(base+route)
   await page.locator('h1').waitFor()
   assert.equal(await page.locator('h1').count(),1,route)
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,route+' overflow at '+width)
   assert.equal(await page.locator('header.gaming-header a[href="/websites"]').count(),0)
   for(const image of await page.locator('.game-art .game-cover').all()){
    assert.equal(await image.evaluate(el=>getComputedStyle(el).objectFit),'contain','complete artwork at '+width)
    assert.equal(await image.evaluate(el=>getComputedStyle(el).transform),'none','no zoom crop at '+width)
   }

  }
  await page.goto(base+'/games')
  assert.equal(await page.locator('.game-card').count(),studioGames.length)
  await page.getByRole('button',{name:'Physics',exact:true}).click()
  assert.equal(await page.locator('.game-card').count(),1)
  await page.getByRole('button',{name:'All games',exact:true}).click()
  await page.getByRole('searchbox',{name:'Search games'}).fill('not-an-existing-game')
  assert.equal(await page.locator('.game-card').count(),0)
  await page.getByRole('button',{name:'Show all games',exact:true}).click()
  assert.equal(await page.locator('.game-card').count(),studioGames.length)
  if(width<=390){
   const columns=await page.locator('.gaming-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)
   assert.equal(columns,3)
   await page.getByRole('button',{name:'Open menu',exact:true}).click()
   assert.equal(await page.getByRole('button',{name:'Close menu',exact:true}).getAttribute('aria-expanded'),'true')
   await page.keyboard.press('Escape')
   assert.equal(await page.getByRole('button',{name:'Open menu',exact:true}).getAttribute('aria-expanded'),'false')
  }
 }
 await page.setViewportSize({width:1440,height:1000})
 await page.goto(base+'/')
 await page.getByRole('searchbox',{name:'Search games'}).fill('Hungry')
 assert.equal(await page.locator('.portal-featured').count(),0,'search hides unrelated featured games')
 assert.equal(await page.locator('.game-card').count(),1)
 await page.getByRole('searchbox',{name:'Search games'}).fill('')
 await page.getByRole('button',{name:'Browse Action games',exact:true}).click()
 assert.equal(await page.locator('.game-card').count(),3,'sidebar and collection share category state')
 await page.getByRole('link',{name:'Player support',exact:true}).click()
 await page.getByRole('searchbox',{name:'Search games'}).fill('water')
 await page.getByRole('searchbox',{name:'Search games'}).press('Enter')
 await page.waitForURL('**/games')
 assert.equal(await page.locator('.game-card').count(),1,'header search works from support and resets the old category')
 await page.setViewportSize({width:1440,height:1000})
 await page.goto(base+'/play/magnet-shift')
 assert.equal(await page.locator('iframe').count(),0,'game files load only after player chooses to play')
 await page.getByRole('button',{name:'Play MAGNET SHIFT',exact:true}).click()
 const game=page.frameLocator('iframe')
 await game.locator('flutter-view').waitFor({timeout:60000})
 await game.locator('#game-startup').waitFor({state:'detached',timeout:60000})
 await game.locator('flt-semantics-placeholder').evaluateAll(els=>els.forEach(el=>el.click()))
 await game.getByRole('button',{name:'Start campaign',exact:true}).waitFor({timeout:15000})
 await game.getByRole('button',{name:'Start campaign',exact:true}).click({force:true})
 await page.waitForTimeout(2000)
 const text=await game.locator('body').innerText()
 assert.ok(!text.includes('Start campaign'),'campaign launches from the real Flutter menu')
 await page.keyboard.press('d')
 await page.keyboard.press('Space')
 await page.getByRole('button',{name:'Close game',exact:true}).click()
 assert.equal(await page.locator('iframe').count(),0,'closing stops and unloads the game')
 assert.deepEqual(errors,[])
 console.log('Gaming browser checks passed: 4 widths, 6 routes, filters, search, 3 mobile columns, menu, real Flutter startup and campaign launch.')
}finally{await browser.close()}
