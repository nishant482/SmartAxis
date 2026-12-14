import {test} from 'node:test'
import assert from 'node:assert/strict'
import {MongoClient} from 'mongodb'
import {MongoMemoryServer} from 'mongodb-memory-server-core'
import {randomUUID,generateKeyPairSync} from 'node:crypto'
import {createApp,passwordHash} from '../server/app.mjs'
import {googleReports} from '../server/google-reports.mjs'
import {browserGames,androidGames} from '../src/data/games.js'

test('guest persistence, event ownership, deduplication, reports and privacy deletion',{timeout:120000},async()=>{
 const memory=await MongoMemoryServer.create({binary:{downloadDir:'qa/mongodb-binaries'}})
 const client=new MongoClient(memory.getUri(),{serverSelectionTimeoutMS:10000}),name='smartaxis_test_'+randomUUID().replaceAll('-','').slice(0,16)
 let server
 try{
  await client.connect();const db=client.db(name),password=randomUUID()
  await db.collection('admins').insertOne({username:'test',passwordHash:await passwordHash(password)})
  const app=createApp({getDb:async()=>db,origins:['http://localhost:5173'],uploadDir:'server/uploads'})
  server=await new Promise(resolve=>{const s=app.listen(0,'127.0.0.1',()=>resolve(s))})
  const base='http://127.0.0.1:'+server.address().port
  const request=(path,body,cookie='',extra={})=>fetch(base+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-Requested-With':'SmartAxis',Origin:'http://localhost:5173','User-Agent':'Integration browser',Cookie:cookie,...extra},body:body?JSON.stringify(body):undefined})
  assert.equal((await request('/api/admin/traffic')).status,401)
  assert.equal((await request('/api/admin/google-reports')).status,401)
  assert.equal((await request('/api/admin/game-traffic/chess')).status,401)
  assert.equal((await request('/api/traffic/guest',{},'',{Origin:'https://example.invalid'})).status,403)
  const first=await request('/api/traffic/guest',{}),cookie=first.headers.get('set-cookie').split(';')[0],guest=await first.json()
  assert.match(first.headers.get('set-cookie'),/HttpOnly/)
  assert.match(first.headers.get('set-cookie'),/SameSite=Lax/)
  assert.equal((await (await request('/api/traffic/guest',{},cookie)).json()).guestId,guest.guestId)
  assert.equal(await db.collection('guests').countDocuments(),1)
  const sessionId=randomUUID(),event={eventId:randomUUID(),sessionId,type:'page_view',path:'/',referrer:'https://www.google.com/search?q=private-search&email=private@example.com',guestId:'forged'}
  assert.equal((await request('/api/traffic/events',event)).status,401)
  assert.equal((await request('/api/traffic/events',event,'sx_guest='+randomUUID()+'.'+'0'.repeat(64))).status,401)
  assert.equal((await request('/api/traffic/events',event,cookie)).status,201)
  assert.equal((await (await request('/api/traffic/events',event,cookie)).json()).duplicate,true)
  assert.equal(await db.collection('trafficEvents').countDocuments(),1)
  const saved=await db.collection('trafficEvents').findOne()
  assert.equal(saved.guestId,guest.guestId);assert.equal(saved.source,'www.google.com')
  assert.ok(!JSON.stringify(saved).includes('private-search'));assert.ok(!('ip' in saved))
  for(const path of ['/admin','/admin/account','/contact','/api/contact','//evil','/?email=secret'])assert.equal((await request('/api/traffic/events',{...event,eventId:randomUUID(),path},cookie)).status,400)
  assert.equal((await request('/api/traffic/events',{...event,eventId:randomUUID(),type:'game_click',gameId:'invented'},cookie)).status,400)
  for(const type of ['game_click','game_start','store_click'])assert.equal((await request('/api/traffic/events',{...event,eventId:randomUUID(),path:'/play/blockade',type,gameId:'blockade-board'},cookie)).status,201)
  const opted=await request('/api/traffic/guest',{},'',{DNT:'1'});assert.equal((await opted.json()).disabled,true);assert.equal(opted.headers.get('set-cookie'),null)
  assert.equal((await (await request('/api/traffic/guest',{},'',{'Sec-GPC':'1'})).json()).disabled,true)
  assert.equal((await (await request('/api/traffic/guest',{},'',{'User-Agent':'Googlebot'})).json()).disabled,true)
  const second=await request('/api/traffic/guest',{}),secondCookie=second.headers.get('set-cookie').split(';')[0]
  await request('/api/traffic/events',{...event,eventId:randomUUID(),sessionId:randomUUID()},secondCookie)
  const login=await request('/api/admin/login',{username:'test',password}),admin=login.headers.get('set-cookie').split(';')[0]
  const oldDate=new Date(Date.now()-45*86400000)
  await db.collection('guests').insertOne({_id:randomUUID(),firstSeen:oldDate,lastSeen:oldDate,device:'Test historical browser'})
  const report=await (await request('/api/admin/traffic?days=7',null,admin)).json()
  assert.equal(report.games.filter(game=>game.online).length,browserGames.length,'All browser games are listed, including zero-activity games')
  assert.equal(report.games.filter(game=>game.storeLink).length,androidGames.length)
  assert.equal(report.daily.length,7,'Quiet days remain visible in the trend chart')
  assert.equal(report.totals.visitors,2);assert.equal(report.totals.pageViews,2);assert.equal(report.totals.sessions,2)
  assert.equal(report.totals.newGuests,2);assert.equal(report.games[0]._id,'blockade-board');assert.equal(report.games[0].totalClicks,2);assert.equal(report.games[0].starts,1)
  assert.equal(report.totals.totalUsers,3,'Total users includes guest IDs outside the selected date range')
  assert.equal(report.totals.todayNew,2);assert.equal(report.totals.todayVisitors,2)
  assert.equal(report.totals.returningGuests,0)
  assert.equal(report.totals.players,1)
  assert.equal(report.guests.length,3);assert.ok(report.guests.every(g=>!g.expiresAt))
  await db.collection('guests').updateOne({_id:guest.guestId},{$set:{firstSeen:oldDate}})
  const returned=await (await request('/api/admin/traffic?days=7',null,admin)).json()
  assert.equal(returned.totals.returningGuests,1);assert.equal(returned.totals.newGuests,1)
  const secondGuest=await second.json()
  await db.collection('trafficEvents').insertOne({...event,_id:randomUUID(),eventId:undefined,guestId:secondGuest.guestId,path:'/play/chess',createdAt:new Date(),expiresAt:new Date(Date.now()+86400000)})
  assert.equal((await request('/api/traffic/events',{...event,eventId:randomUUID(),type:'page_view',path:'/play/water-sort',gameId:'not-trusted'},secondCookie)).status,201)
  assert.equal((await request('/api/traffic/events',{...event,eventId:randomUUID(),type:'game_click',gameId:'fruit-rush'},secondCookie)).status,201)
  assert.equal((await request('/api/traffic/events',{...event,eventId:randomUUID(),type:'store_click',gameId:'worm-fight'},secondCookie)).status,201)
  const detailed=await (await request('/api/admin/traffic?days=7',null,admin)).json()
  assert.equal(detailed.games.find(g=>g._id==='chess').visitors,1,'Legacy direct page views count against the correct game')
  assert.equal(detailed.games.find(g=>g._id==='chess').players,0)
  assert.equal(detailed.games.find(g=>g._id==='water-sort').pageViews,1,'New direct page views derive the game ID from its path')
  assert.equal(detailed.games.find(g=>g._id==='fruit-rush').visitors,0,'Clicks alone are not visitors')
  assert.equal(detailed.games.find(g=>g._id==='fruit-rush').clicks,1)
  assert.equal(detailed.games.find(g=>g._id==='worm-fight').storeUsers,1)
  const gameReport=await (await request('/api/admin/game-traffic/chess?days=7',null,admin)).json()
  assert.equal(gameReport.total,1);assert.equal(gameReport.guests[0].id,secondGuest.guestId);assert.equal(gameReport.guests[0].visits,1)
  assert.equal((await request('/api/admin/game-traffic/not-a-game',null,admin)).status,404)
  assert.equal((await request('/api/traffic/forget',{},cookie)).status,200)
  assert.equal(await db.collection('guests').countDocuments(),2)
  assert.equal(await db.collection('trafficEvents').countDocuments({guestId:guest.guestId}),0)
  assert.ok(await db.collection('trafficEvents').countDocuments({guestId:secondGuest.guestId})>0)
 }finally{
  if(server)await new Promise(resolve=>server.close(resolve))
  assert.match(name,/^smartaxis_test_[a-f\d]{16}$/)
  await client.db(name).dropDatabase().catch(()=>{});await client.close();await memory.stop()
 }
})

test('Google panels are explicitly disconnected without server credentials',async()=>{
 const report=await googleReports(30,{env:{}})
 assert.equal(report.connected,false);assert.equal(report.analytics.status,'not_connected')
 assert.ok(!report.analytics.totals)
})
test('Google reporting uses read-only scopes and returns actual API results',async()=>{
 const {privateKey}=generateKeyPairSync('rsa',{modulusLength:2048})
 const calls=[],env={GOOGLE_SERVICE_ACCOUNT_JSON:JSON.stringify({client_email:'testing@example.invalid',private_key:privateKey.export({type:'pkcs8',format:'pem'})})}
 const fetcher=async(url,options)=>{
  calls.push({url,options})
  if(url.includes('oauth2')){
   const jwt=options.body.get('assertion').split('.'),claims=JSON.parse(Buffer.from(jwt[1],'base64url'))
   assert.match(claims.scope,/analytics.readonly/);assert.match(claims.scope,/webmasters.readonly/)
   return Response.json({access_token:'test-token',expires_in:3600})
  }
  const body=JSON.parse(options.body)
  if(url.includes('analyticsdata'))return Response.json({rows:[{dimensionValues:[{value:'India'}],metricValues:body.metrics.map(()=>({value:'7'}))}]})
  return Response.json({rows:[{keys:['example query'],clicks:3,impressions:20,position:4.5,ctr:0.15}]})
 }
 const report=await googleReports(7,{env,fetcher})
 assert.equal(report.analytics.status,'connected');assert.equal(report.search.status,'connected')
 assert.equal(report.analytics.totals[0],7);assert.equal(report.search.queries[0].clicks,3)
 assert.ok(!JSON.stringify(report).includes('test-token'));assert.ok(!JSON.stringify(report).includes('PRIVATE KEY'))
 assert.equal(calls.length,8)
})
