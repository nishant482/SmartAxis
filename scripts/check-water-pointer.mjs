import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:5173'
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu']})
const page=await browser.newPage({viewport:{width:390,height:780}}),errors=[]
page.on('pageerror',error=>errors.push(error.message))
try{
 await page.goto(base+'/playable/water-sort/index.html',{waitUntil:'domcontentloaded'})
 await page.waitForTimeout(8000)
 await page.screenshot()
 await page.mouse.click(5,5,{delay:100})
 await page.waitForTimeout(700)
 await page.screenshot()
 await page.mouse.click(195,530,{delay:100})
 await page.waitForTimeout(3000)
 await page.screenshot()
 await page.mouse.click(55,350,{delay:100})
 await page.waitForTimeout(700)
 await page.screenshot()
 await page.mouse.click(240,350,{delay:100})
 await page.waitForTimeout(1800)
 const sample=await sharp(await page.screenshot()).extract({left:236,top:445,width:8,height:8}).png().toBuffer()
 const poured=await sharp(sample).stats()
 assert.ok(poured.channels[0].mean>150&&poured.channels[1].mean>130&&poured.channels[2].mean<130,'yellow liquid reaches the third tube')
 assert.ok((await page.evaluate(async()=> (await indexedDB.databases()).map(database=>database.name))).some(name=>name.startsWith('smartx:water-sort:')))
 assert.deepEqual(errors,[])
 console.log('Water Sort passed: game generation, tube selection, real pour and namespaced save.')
}finally{await browser.close()}
