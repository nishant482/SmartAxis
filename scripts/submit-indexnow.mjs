import {readFile,readdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {siteUrl} from '../src/lib/seo.js'
import {playingGuides} from '../src/data/playing-guides.js'
import {browserGames} from '../src/data/games.js'
const files=(await readdir('public')).filter(name=>/^[a-f\d]{32}\.txt$/.test(name))
assert.equal(files.length,1,'One public IndexNow verification file is required')
const key=(await readFile('public/'+files[0],'utf8')).trim(),keyLocation=siteUrl+'/'+files[0]
assert.equal(key+'.txt',files[0])
const paths=[...new Set(['/','/guides',...playingGuides.map(guide=>guide.path),...playingGuides.map(guide=>browserGames.find(game=>game.id===guide.gameId).playPath)])]
const urlList=paths.map(path=>siteUrl+(path==='/'?'':path))
const verification=await fetch(keyLocation,{signal:AbortSignal.timeout(20000)})
assert.equal(verification.status,200,'Deploy the ownership file before submission')
assert.equal((await verification.text()).trim(),key)
for(const url of urlList){const response=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(20000)});assert.equal(response.status,200,url);const html=await response.text();assert.ok(html.includes('href="'+url+'"'),url+' has its canonical');assert.ok(!/name="robots" content="noindex/.test(html))}
const response=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:new URL(siteUrl).host,key,keyLocation,urlList}),signal:AbortSignal.timeout(25000)})
console.log(JSON.stringify({engine:'IndexNow participants',status:response.status,urls:urlList.length,accepted:[200,202].includes(response.status),note:'Receipt is not indexing or ranking confirmation. This does not submit to Google Search Console.'}))
if(![200,202].includes(response.status))process.exitCode=1
