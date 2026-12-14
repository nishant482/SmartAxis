import {test} from 'node:test'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {MongoClient} from 'mongodb'
import {MongoMemoryServer} from 'mongodb-memory-server-core'
import {createApp,passwordHash} from '../server/app.mjs'

test('reviews remain admin-only until approved; rating summaries, ownership and moderation are enforced',{timeout:120000},async()=>{
 const memory=await MongoMemoryServer.create({binary:{downloadDir:'qa/mongodb-binaries'}}),client=new MongoClient(memory.getUri())
 let server
 try{
  await client.connect();const db=client.db('reviews_test'),password=randomUUID()
  await db.collection('admins').insertOne({username:'test',passwordHash:await passwordHash(password)})
  await db.collection('gameReviews').createIndex({gameId:1,reviewerHash:1},{unique:true})
  const app=createApp({getDb:async()=>db,origins:['http://localhost:5173'],uploadDir:'server/uploads'})
  server=await new Promise(resolve=>{const s=app.listen(0,'127.0.0.1',()=>resolve(s))})
  const base='http://127.0.0.1:'+server.address().port
  const request=(path,{method='GET',body,cookie='',origin='http://localhost:5173'}={})=>fetch(base+path,{method,headers:{Cookie:cookie,Origin:origin,'X-Requested-With':'SmartAxis','Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})
  const submit={name:'Guest tester',rating:2,text:'The game is fun but the controls could be clearer.',status:'approved'}
  assert.equal((await request('/api/admin/reviews')).status,401)
  assert.equal((await request('/api/reviews/not-a-browser-game')).status,404)
  assert.equal((await request('/api/reviews/chess',{method:'POST',body:submit})).status,403)
  assert.equal((await request('/api/reviews/play',{method:'POST',body:{gameId:'chess'},origin:'https://evil.invalid'})).status,403)
  const play=await request('/api/reviews/play',{method:'POST',body:{gameId:'chess'}}),cookie=play.headers.get('set-cookie').split(';')[0],{ticket}=await play.json()
  assert.match(play.headers.get('set-cookie'),/HttpOnly/);assert.match(play.headers.get('set-cookie'),/Path=\/api\/reviews/)
  assert.equal((await request('/api/reviews/chess',{method:'POST',body:{...submit,ticket},cookie:cookie.replace(/.$/,'x')})).status,403)
  assert.equal((await request('/api/reviews/chess',{method:'POST',body:{...submit,ticket:ticket+'x'},cookie})).status,403)
  assert.equal((await request('/api/reviews/blockade-board',{method:'POST',body:{...submit,ticket},cookie})).status,403)
  for(const rating of [0,6,2.5,'5',{$gt:0}])assert.equal((await request('/api/reviews/chess',{method:'POST',body:{...submit,ticket,rating},cookie})).status,400)
  assert.equal((await request('/api/reviews/chess',{method:'POST',body:{...submit,ticket,text:'short'},cookie})).status,400)
  const created=await request('/api/reviews/chess',{method:'POST',body:{...submit,ticket},cookie});assert.equal(created.status,201)
  const {id}=await created.json()
  assert.equal((await request('/api/reviews/chess',{method:'POST',body:{...submit,ticket},cookie})).status,409)
  const publicPending=await (await request('/api/reviews/chess?status=pending')).json()
  assert.equal(publicPending.reviews.length,0);assert.equal(publicPending.summary.count,0)
  assert.ok(!JSON.stringify(publicPending).includes(submit.text));assert.ok(!JSON.stringify(publicPending).includes('reviewerHash'))
  assert.equal((await (await request('/api/reviews/chess',{cookie})).json()).mine.status,'pending')
  assert.equal((await request('/api/admin/reviews/'+id,{method:'PATCH',body:{status:'approved'}})).status,401)
  const login=await request('/api/admin/login',{method:'POST',body:{username:'test',password}}),admin=login.headers.get('set-cookie').split(';')[0]
  const inbox=await (await request('/api/admin/reviews?status=pending',{cookie:admin})).json()
  assert.equal(inbox.counts.pending,1);assert.equal(inbox.reviews[0].text,submit.text)
  assert.ok(!('reviewerHash' in inbox.reviews[0]))
  assert.equal((await request('/api/admin/reviews/'+id,{method:'PATCH',body:{status:'approved'},cookie:admin})).status,200)
  const approved=await (await request('/api/reviews/chess')).json()
  assert.equal(approved.reviews.length,1);assert.equal(approved.summary.average,2);assert.equal(approved.reviews[0].name,submit.name)
  assert.deepEqual(Object.keys(approved.reviews[0]).sort(),['id','name','publishedAt','rating','text'])
  assert.equal((await request('/api/admin/reviews/'+id,{method:'PATCH',body:{status:'pending'},cookie:admin})).status,200)
  assert.equal((await (await request('/api/reviews/chess')).json()).summary.count,0)
  assert.equal((await request('/api/admin/reviews/'+id,{method:'PATCH',body:{status:'rejected'},cookie:admin})).status,200)
  assert.equal((await (await request('/api/reviews/chess')).json()).reviews.length,0)
  assert.equal((await request('/api/admin/reviews/'+id,{method:'PATCH',body:{status:{$ne:'pending'}},cookie:admin})).status,400)
  assert.equal((await request('/api/admin/reviews?gameId=missing',{cookie:admin})).status,404)
  const other=await request('/api/reviews/play',{method:'POST',body:{gameId:'chess'}}),otherCookie=other.headers.get('set-cookie').split(';')[0]
  await request('/api/reviews/forget',{method:'POST',body:{},cookie:otherCookie})
  assert.equal(await db.collection('gameReviews').countDocuments(),1,'A different reviewer cannot erase another browser’s reviews')
  await request('/api/reviews/forget',{method:'POST',body:{},cookie})
  assert.equal(await db.collection('gameReviews').countDocuments(),0)
 }finally{if(server)await new Promise(resolve=>server.close(resolve));await client.close();await memory.stop()}
})
