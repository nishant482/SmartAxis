import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:4173'
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu']})
const page=await browser.newPage({viewport:{width:390,height:780}}),errors=[]
page.on('pageerror',e=>errors.push(e.message))
async function open(slug){await page.goto(base+'/playable/'+slug+'/index.html');await page.locator('flutter-view').waitFor({timeout:60000});await page.locator('#game-startup').waitFor({state:'detached',timeout:60000});await page.waitForTimeout(6500);await page.locator('flt-semantics-placeholder').evaluateAll(es=>es.forEach(e=>e.click()));await page.waitForTimeout(500)}
try{
 await open('fruit-merge')
 const before=await page.screenshot()
 await page.mouse.click(100,460);await page.waitForTimeout(1300);await page.mouse.click(100,460);await page.waitForTimeout(1800)
 assert.notDeepEqual(await page.screenshot(),before,'dropping fruit updates the box')
 await page.screenshot({path:'qa/fruit-merge-playing.png'})
 await page.setViewportSize({width:1000,height:600});await open('fruit-rush')
 await page.mouse.click(490,540);await page.waitForTimeout(2200)
 assert.ok(!(await page.locator('body').innerText()).includes('PLAY ARCADE'),'arcade starts')
 await page.mouse.move(100,450);await page.mouse.down();for(let x=100;x<900;x+=40)await page.mouse.move(x,330+Math.sin(x)*100,{steps:2});await page.mouse.up()
 await page.screenshot({path:'qa/fruit-rush-playing.png'})
 await page.setViewportSize({width:390,height:780});await open('emoji-quiz')
 await page.getByText('PLAY',{exact:true}).click({force:true});await page.waitForTimeout(1400)
 assert.match(await page.locator('body').innerText(),/Level 1/)
 for(const letter of 'SUNFLOWER'){
  let chosen=false
  for(const tile of await page.getByText(letter,{exact:true}).all()){
   const box=await tile.boundingBox()
   if(box&&box.y>500){await page.mouse.click(box.x+box.width/2,box.y+box.height/2);chosen=true;break}
  }
  assert.ok(chosen,'available letter '+letter)
  await page.waitForTimeout(180)
 }
 await page.waitForTimeout(1300)
 assert.match(await page.locator('body').innerText(),/Level 2|Correct|Complete|Next/i,'correct letters complete the emoji puzzle')
 await page.screenshot({path:'qa/emoji-quiz-playing.png'})
 assert.ok(!(await page.locator('body').innerText()).includes('Word Mode'),'quiz leaves the main menu')
 assert.deepEqual(errors,[])
 console.log('New native browser games start and accept gameplay input without JavaScript errors.')
}finally{await browser.close()}
