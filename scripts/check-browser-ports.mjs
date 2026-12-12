import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:5173'
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu']})
const page=await browser.newPage({viewport:{width:390,height:780}}),errors=[]
let active=''
page.on('pageerror',error=>errors.push(active+': '+error.message))
async function open(slug,enableSemantics=true){
 active=slug
 await page.goto(base+'/playable/'+slug+'/index.html',{waitUntil:'domcontentloaded'})
 await page.locator('flutter-view').waitFor({timeout:60000})
 await page.locator('#game-startup').waitFor({state:'detached',timeout:60000})
 await page.waitForTimeout(6500)
 if(enableSemantics)await page.locator('flt-semantics-placeholder').evaluateAll(elements=>elements.forEach(element=>element.click()))
 await page.waitForTimeout(500)
}
try{
 await open('fruit-merge-drop')
 await page.mouse.click(348,24) // First-launch Skip.
 await page.waitForTimeout(900)
 await page.mouse.click(195,605) // Start Game.
 await page.waitForTimeout(1300)
 assert.match(await page.locator('body').innerText(),/Lv1/)
 const fruitBefore=await page.screenshot()
 await page.mouse.click(160,345)
 await page.waitForTimeout(800)
 assert.notDeepEqual(await page.screenshot(),fruitBefore,'fruit input changes the board')

 await open('chess')
 await page.getByRole('button',{name:'TWO PLAYERS',exact:true}).click({force:true})
 await page.waitForTimeout(1400)
 await page.mouse.click(216,474) // e2.
 await page.mouse.click(216,391) // e4.
 await page.waitForTimeout(800)
 assert.match(await page.locator('body').innerText(),/BLACK\nTo move/,'a legal white pawn move changes the turn')

 await open('emoji-match')
 await page.getByRole('button',{name:'Level 1',exact:true}).click({force:true})
 await page.waitForTimeout(800)
 const buffer=await page.screenshot()
 let cards=[]
 for(let i=0;i<10;i++){
  const x=16+(i%4)*93.5,y=116+Math.floor(i/4)*93.5
  const pixels=await sharp(buffer).extract({left:Math.round(x+10),top:Math.round(y+10),width:57,height:57}).resize(20,20).removeAlpha().raw().toBuffer()
  cards.push({x:x+38,y:y+38,pixels})
 }
 // Match the real rendered sprites rather than accessing private game state.
 while(cards.length){
  let best
  for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){
   let diff=0
   for(let k=0;k<cards[i].pixels.length;k++)diff+=(cards[i].pixels[k]-cards[j].pixels[k])**2
   if(!best||diff<best.diff)best={i,j,diff}
  }
  const a=cards[best.i],b=cards[best.j]
  await page.mouse.click(a.x,a.y);await page.mouse.click(b.x,b.y)
  await page.waitForTimeout(900)
  cards=cards.filter(card=>card!==a&&card!==b)
 }
 await page.getByText('Level 1 Completed!',{exact:true}).waitFor()
 await page.getByRole('button',{name:'Level 2',exact:true}).click({force:true})
 await page.reload({waitUntil:'domcontentloaded'})
 await page.waitForTimeout(4500)
 await page.locator('flt-semantics-placeholder').evaluateAll(elements=>elements.forEach(element=>element.click()))
 await page.getByRole('button',{name:'Level 2',exact:true}).waitFor({timeout:15000})
 const databases=await page.evaluate(async()=> (await indexedDB.databases()).map(database=>database.name))
 assert.ok(databases.some(name=>name.startsWith('smartx:chess:')))
 assert.ok(databases.some(name=>name.startsWith('smartx:fruit-merge-drop:')))
 assert.deepEqual(errors,[])
 console.log('Browser ports passed: Fruit input, legal Chess move, Emoji level completion/reload and isolated saves.')
}finally{await browser.close()}
