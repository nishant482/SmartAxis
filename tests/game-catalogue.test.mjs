import { test } from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { stat } from 'node:fs/promises'
import { androidGames,studioGames } from '../src/data/games.js'
import { portfolio } from '../src/data/portfolio.js'

test('owner-selected Play Store catalogue has all 16 correct links and real local artwork',async()=>{
 const packages=['com.hole.in.city.eater','com.hungryball.digpuzzle','com.arrow.puzzle.io','com.water.sort.asmr.matching','com.swarm.blaster.game','com.tidyroom.homesort','com.wormfight.game','com.arrows.puzzle.game','com.knife.hit.king','com.cannonclash.game','com.fruit.wallpapers.com','com.alienevolution.spider','com.rotate.rings.challenge','com.mindflicker.puzzle','com.emojigame.emojipuzzle','com.fruitdrop.juicymerge.blast']
 assert.deepEqual(androidGames.map(game=>game.packageId),packages)
 assert.equal(new Set(androidGames.map(game=>game.id)).size,16)
 assert.equal(studioGames.filter(game=>game.online).length,1)
 for(const game of androidGames){
  assert.equal(game.link,'https://play.google.com/store/apps/details?id='+game.packageId)
  assert.ok((await stat('public'+game.image)).size>0)
  assert.ok((await stat('public'+game.cover)).size>0)
  const dimensions=await sharp('public'+game.cover).metadata()
  assert.equal(dimensions.width,game.artWidth)
  assert.equal(dimensions.height,game.artHeight)
  if(['hole-in','water-sort','hungry-ball','rotate-rings'].includes(game.id))assert.ok(dimensions.height/dimensions.width>1.7,'original portrait artwork must not be cropped into landscape')
  const detail=portfolio.find(item=>item.id===game.id)
  assert.equal(detail?.link,game.link,'detail page must use the current published package')
  assert.equal(detail?.title,game.title)
 }
 assert.equal(androidGames.find(game=>game.packageId==='com.fruit.wallpapers.com').category,'Wallpapers')
 assert.equal(androidGames.find(game=>game.packageId==='com.fruit.wallpapers.com').genre,'Personalization')
 assert.match(androidGames.find(game=>game.packageId==='com.mindflicker.puzzle').title,/Blockade/)
 assert.ok(!androidGames.some(game=>game.releaseStage==='testing'))
})
