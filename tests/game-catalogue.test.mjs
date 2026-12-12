import { test } from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { stat,readFile } from 'node:fs/promises'
import { androidGames,studioGames,browserGames } from '../src/data/games.js'
import { portfolio } from '../src/data/portfolio.js'

test('owner-selected Play Store catalogue has all 29 correct links and real local artwork',async()=>{
 const packages=JSON.parse(await readFile('src/data/owner-packages.json','utf8'))
 assert.deepEqual(androidGames.map(game=>game.packageId),packages)
 assert.equal(new Set(androidGames.map(game=>game.id)).size,29)
 assert.equal(studioGames.filter(game=>game.online).length,12)
 for(const game of androidGames){
  assert.equal(game.link,'https://play.google.com/store/apps/details?id='+game.packageId)
  assert.ok((await stat('public'+game.image)).size>0)
  assert.ok((await stat('public'+game.cover)).size>0)
  const dimensions=await sharp('public'+game.cover).metadata()
  if(game.artWidth)assert.equal(dimensions.width,game.artWidth)
  if(game.artHeight)assert.equal(dimensions.height,game.artHeight)
  if(['hole-in','water-sort','hungry-ball','rotate-rings'].includes(game.id))assert.ok(dimensions.height/dimensions.width>1.7,'original portrait artwork must not be cropped into landscape')
  const feature=await sharp('public'+game.featureGraphic).metadata()
  assert.equal(feature.width,1024)
  assert.equal(feature.height,500)
  assert.equal(feature.width,game.featureWidth)
  assert.equal(feature.height,game.featureHeight)
  const detail=portfolio.find(item=>item.id===game.id)
  assert.equal(detail?.link,game.link,'detail page must use the current published package')
  assert.equal(detail?.title,game.title)
 }
 assert.equal(androidGames.find(game=>game.packageId==='com.fruit.wallpapers.com').category,'Wallpapers')
 assert.equal(androidGames.find(game=>game.packageId==='com.fruit.wallpapers.com').genre,'Personalization')
 assert.match(androidGames.find(game=>game.packageId==='com.mindflicker.puzzle').title,/Blockade/)
 assert.ok(!androidGames.some(game=>game.releaseStage==='testing'))
})

test("every online game has a distinct playable runtime",async()=>{
 assert.equal(new Set(browserGames.map(game=>game.playPath)).size,browserGames.length)
 for(const game of browserGames){assert.ok((await stat("public"+game.browserSrc)).size>0);const html=await readFile("public"+game.browserSrc,"utf8");assert.ok(html.includes("noindex"));assert.ok(game.controls.length>0)}
})
