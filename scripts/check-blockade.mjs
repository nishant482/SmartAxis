import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:4173'
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu']})
const page=await browser.newPage({viewport:{width:390,height:780}}),errors=[]
page.on('pageerror',e=>errors.push(e.message))
async function boot(){await page.goto(base+'/playable/blockade/index.html');await page.locator('flutter-view').waitFor({timeout:60000});await page.locator('#game-startup').waitFor({state:'detached',timeout:60000});await page.waitForTimeout(6500)}
async function semantics(){await page.locator('flt-semantics-placeholder').evaluateAll(es=>es.forEach(e=>e.click()));await page.waitForTimeout(200)}
try{
 await boot();await semantics();await page.getByText("Let's play",{exact:true}).click({force:true})
 // Real pointer input uses the normal game surface, without the inspector overlay.
 await boot();await page.mouse.click(110,260,{delay:100});await page.waitForTimeout(1200)
 await page.mouse.click(195,490,{delay:100});await page.waitForTimeout(1500)
 await page.mouse.click(100,740,{delay:100});await page.mouse.click(289,433,{delay:100});await page.waitForTimeout(1500)
 await page.screenshot({path:'qa/blockade-playing.png'})
 await page.mouse.click(35,37,{delay:100});await semantics()
 await page.getByText('Go home',{exact:false}).click({force:true});await page.waitForTimeout(600)
 const saved=await page.evaluate(()=>{const key=Object.keys(localStorage).find(k=>k.endsWith('match'));let value=localStorage.getItem(key);for(let i=0;i<3&&typeof value==='string';i++){try{value=JSON.parse(value)}catch{break}}return value})
 assert.ok(saved?.b,'pause and Go home save the actual match')
 assert.equal(saved.b.pos[0],67,'human orb advances one legal square')
 assert.equal(saved.b.t,0,'the bot replies and hands the turn back')
 assert.ok(saved.b.pos[1]!==4||saved.b.w.length>1,'the bot makes a real move or wall placement')
 assert.equal(saved.b.wl[0],9,'placing a legal wall spends exactly one human wall')
 assert.equal(saved.hw,1)
 await boot();await semantics()
 await page.getByText('Resume match',{exact:false}).waitFor({timeout:10000})
 await page.getByText('Resume match',{exact:false}).click({force:true});await page.waitForTimeout(800)
 assert.match(await page.locator('body').innerText(),/vs Pip/)
 await page.screenshot({path:'qa/blockade-resumed.png'})
 assert.deepEqual(errors,[])
 console.log('Blockade passed: original game boots, legal pawn move, bot reply, legal wall placement, saved match and resume after reopening.')
}finally{await browser.close()}
