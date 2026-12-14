import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {pageMetadata} from '../src/lib/seo.js'

const keywords=`free online games
play games online
online games free
free browser games
games without download
play games without downloading
HTML5 games online
mobile games online
free mobile games
browser games for PC
free games for PC
casual games online
arcade games online
free arcade games
puzzle games online
free puzzle games
brain games online
strategy games online
free strategy games
board games online
multiplayer games online
two player games online
games to play with friends
free Android games
Android games download
best free Android games
offline games for Android
new mobile games
free games download
mobile browser games
play HTML5 games
instant games online
no installation games
fun games online
best online games
free web games
online gaming website
free gaming website
play games in browser
online games for mobile
blockade game
blockade online game
play blockade online
blockade strategy game
blockade board game
free blockade game
strategy board games
wall strategy game
board game against computer
two player board games
block puzzle online
block blast online
free block puzzle game
water sort puzzle online
water sorting game
bottle sort puzzle
color sorting puzzle
fruit drop game
fruit drop online
fruit puzzle game
fruit merge game
knife hit online
knife throwing game
arcade knife game
chess online free
chess game against computer
chess browser game
emoji match game
emoji puzzle online
brain puzzle games
logic games online
free thinking games
adventure games online
action games online
racing games online
car games online
bike racing games online
free sports games online
best browser games for PC
best free online games without downloading
free online games for mobile browser
play puzzle games without downloading
best strategy games to play online
free board games without installation
best brain games for Android
free HTML5 games for mobile
online games without installation
games to play instantly
best casual games online
free multiplayer browser games
free games for Android and iOS
new games on Google Play
best puzzle games for Android
free offline puzzle games
online board games against computer
play free arcade games in browser
free strategy board games online
mobile puzzle games free
free fun games without download
best free browser games online`.split('\n')

const mapping=new Map()
for(const [path,numbers] of [
 ['/',[1,2,3,9,12,34,36,37,38,99]],
 ['/play',[4,5,6,8,10,11,30,32,33,39,40,81,87,88]],
 ['/play/arcade-games',[13,14,96]],
 ['/play/puzzle-games',[15,16,17,70,71,72,82,98]],
 ['/play/board-games',[18,19,20,22,23,47,49,50,84,95,97]],
 ['/games',[24,25,27,94]],
 ['/play/blockade',[41,42,43,44,45,46,48]],
 ['/play/block-blast',[51,52,53]],
 ['/play/water-sort',[54,55,56,57]],
 ['/play/fruit-merge-drop',[58,59]],
 ['/play/fruit-games',[60]],
 ['/play/fruit-merge',[61]],
 ['/play/knife-hit',[62,63,64]],
 ['/play/chess',[65,66,67]],
 ['/play/emoji-match',[68]],
 ['/play/emoji-games',[69]],
])for(const number of numbers){assert.ok(!mapping.has(number));mapping.set(number,path)}

const omitted=new Map()
for(const number of [26,35,79,80,83,85,89,93,100])omitted.set(number,'Skip generic best-list comparisons; target the actual game or collection instead. No independent best-game review is published here.')
for(const number of [7,31,86])omitted.set(number,'Use browser-game wording for the mixed Flutter/JavaScript catalogue; no dedicated HTML5 engine collection is being claimed.')
for(const number of [21,90])omitted.set(number,'Remote multiplayer and matchmaking are not supported by the current browser games. Use local two-player wording where available.')
for(const number of [28,92])omitted.set(number,'No verified recent-release schedule supports a new-games landing page.')
for(const number of [73,74,75,76,77,78])omitted.set(number,'No matching browser adventure/action/racing/car/bike/sports collection. Existing arcade and city-eater games have their own accurate pages.')
omitted.set(29,'Do not imply this site hosts general free PC/mobile game downloads; use official Android store links.')
omitted.set(91,'No native iOS app listings have been supplied or verified. Browser support does not mean an iOS app is published.')

const qualified=new Map([
 [9,'Use free mobile browser games, not an unverified claim that every Android app is free.'],
 [11,'Use free browser games for PC; do not promise native Windows game downloads.'],
 [22,'Qualify as local two-player games on one device.'],
 [23,'Qualify as games to play with friends on the same device; no remote invitations or matchmaking.'],
 [24,'Verify pricing for each current Play Store listing before a blanket free-Android-games claim.'],
 [27,'Verify offline Android support per listing; the website Offline Games label is not proof of native offline support.'],
 [32,'Instant means no app installation, not zero loading time; game assets still need a connection.'],
 [50,'Use two-player board games on one shared device.'],
 [88,'Games load in the browser; do not promise immediate or zero-wait startup.'],
 [94,'Verify offline and pricing features for each Android app; browser games need a connection to load.'],
])
const priorities=new Set([41,42,43,44,45,46,48,51,52,53,54,55,56,58,59,60,61,62,63,65,66,67,68,69])
assert.equal(keywords.length,100)
const rows=keywords.map((keyword,index)=>{
 const number=index+1,path=mapping.get(number)||''
 assert.ok(path||omitted.has(number),'Unreviewed keyword '+number)
 if(path)assert.ok(pageMetadata[path],'Target route exists: '+path)
 return {number,keyword,status:omitted.has(number)?'Omit':qualified.has(number)?'Qualified target':'Target',path:omitted.has(number)?'':path,priority:priorities.has(number)?'Game-specific':'Supporting',reason:omitted.get(number)||qualified.get(number)||'Matches the shipped game or catalogue. Use naturally in relevant copy, not as a repeated keyword list.',monthlySearchVolume:'Not measured'}
})
const columns=['number','keyword','status','path','priority','reason','monthlySearchVolume']
const csv=[columns,...rows.map(row=>columns.map(key=>row[key]))].map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\r\n')
await writeFile('docs/reviewed-search-keywords.csv','\uFEFF'+csv+'\r\n')
const totals=rows.reduce((all,row)=>({...all,[row.status]:(all[row.status]||0)+1}),{})
console.log(JSON.stringify({reviewed:rows.length,totals,report:'docs/reviewed-search-keywords.csv'}))
