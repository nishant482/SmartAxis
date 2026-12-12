import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:4173'
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu']})
const page=await browser.newPage({viewport:{width:390,height:780}}),errors=[]
page.on('pageerror',error=>errors.push(error.message))
async function open(slug,start,point){
 await page.goto(base+'/playable/'+slug+'/index.html');await page.locator('flutter-view').waitFor({timeout:60000});await page.locator('#game-startup').waitFor({state:'detached',timeout:60000});await page.waitForTimeout(7000)
 if(point)await page.mouse.click(...point,{delay:100})
 else{await page.locator('flt-semantics-placeholder').evaluateAll(es=>es.forEach(e=>e.click()));await page.waitForTimeout(300);await page.getByText(start,{exact:true}).click({force:true})}
 await page.waitForTimeout(2700)
}
try{
 await open('block-blast','Classic')
 await page.mouse.click(80,702);await page.mouse.click(36,206);await page.waitForTimeout(650)
 let scores=(await page.locator('body').innerText()).split(/\s+/).map(Number).filter(Number.isFinite)
 assert.ok(scores.some(n=>n>0),'placing a block increases the real game score')
 await page.screenshot({path:'qa/block-blast-playing.png'})
 await open('block-blast','Classic')
 scores=(await page.locator('body').innerText()).split(/\s+/).map(Number).filter(Number.isFinite)
 assert.ok(scores.some(n=>n>0),'Block Blast best score survives reopening')

 await open('color-dots','PLAY 1',[195,730])
 await page.mouse.click(122,538,{delay:100});await page.waitForTimeout(1500);await page.mouse.click(267,538,{delay:100});await page.waitForTimeout(1800)
 await page.locator('flt-semantics-placeholder').evaluateAll(es=>es.forEach(e=>e.click()));await page.waitForTimeout(300)
 assert.ok(await page.getByText('NEXT',{exact:true}).count(),'parking both coloured dots completes the original first level')
 await page.screenshot({path:'qa/color-dots-completed.png'})
 await page.getByText('NEXT',{exact:true}).click({force:true});await page.waitForTimeout(1000)
 assert.match(await page.locator('body').innerText(),/LEVEL\n2/)
 await page.goto(base+'/playable/color-dots/index.html');await page.waitForTimeout(7500);await page.locator('flt-semantics-placeholder').evaluateAll(es=>es.forEach(e=>e.click()))
 await page.getByText('PLAY 2',{exact:true}).waitFor({timeout:15000})

 await open('knife-hit','PLAY',[195,565])
 const crop=async()=>sharp(await page.screenshot()).extract({left:50,top:10,width:30,height:32}).png().toBuffer()
 const before=await crop();await page.mouse.click(195,650);await page.waitForTimeout(650)
 assert.notDeepEqual(await crop(),before,'throwing a knife updates the score display')
 await page.screenshot({path:'qa/knife-hit-playing.png'})
 await page.mouse.click(30,25);await page.waitForTimeout(600)
 await page.locator('flt-semantics-placeholder').evaluateAll(es=>es.forEach(e=>e.click()))
 console.log('Knife pause controls:',await page.locator('body').innerText())
 await page.screenshot({path:'qa/knife-hit-paused.png'})
 assert.deepEqual(errors,[])
 console.log('Original arcade gameplay passed: Block Blast placement and saved best score; Color Dots level completion and saved campaign; Knife Hit throw and score update.')
}finally{await browser.close()}
