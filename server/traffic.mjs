import {randomUUID,createHmac,timingSafeEqual} from 'node:crypto'
import rateLimit from 'express-rate-limit'
import {androidGames,browserGames} from '../src/data/games.js'
import {googleReports} from './google-reports.mjs'

const day=86400000, uuid=/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i
const catalogue=new Map([...androidGames,...browserGames].map(g=>[g.id,g]))
const types=['page_view','game_click','game_start','store_click']
function publicPath(value){return typeof value==='string' && /^\/(?!\/)[\w/.-]{0,180}$/.test(value) && !/^\/(admin|api|contact|playable)(\/|$)/.test(value)}
export function registerTraffic(app,{getDb,auth,production,RequestError,secret=process.env.GUEST_COOKIE_SECRET||process.env.MONGODB_URI||randomUUID()}){
 const cookie={httpOnly:true,secure:production,sameSite:'lax',path:'/api/traffic',maxAge:180*day}
 const sign=id=>createHmac('sha256',secret).update('guest:'+id).digest('hex')
 function guest(req){
  const value=(req.headers.cookie||'').match(/(?:^|;\s*)sx_guest=([^;]+)/)?.[1]||''
  const [id,signature]=value.split('.')
  return uuid.test(id||'') && /^[a-f\d]{64}$/.test(signature||'') && timingSafeEqual(Buffer.from(signature,'hex'),Buffer.from(sign(id),'hex')) ? id : null
 }
 function excluded(req){return req.get('DNT')==='1'||req.get('Sec-GPC')==='1'||/bot|spider|crawler|headless|lighthouse|pagespeed/i.test(req.get('User-Agent')||'')}
 const limit=rateLimit({windowMs:60000,limit:120,standardHeaders:'draft-8',legacyHeaders:false,message:{error:'Too many activity requests.'}})
 app.post('/api/traffic/guest',limit,async(req,res)=>{
  if(excluded(req))return res.json({disabled:true})
  const id=guest(req)||randomUUID(),now=new Date(),db=await getDb()
  const device=/mobile|android|iphone/i.test(req.get('User-Agent')||'')?'Mobile':'Desktop / tablet'
  await db.collection('guests').updateOne({_id:id},{$setOnInsert:{firstSeen:now,device},$set:{lastSeen:now,expiresAt:new Date(+now+180*day)}},{upsert:true})
  res.cookie('sx_guest',id+'.'+sign(id),cookie).json({guestId:id})
 })
 app.post('/api/traffic/events',limit,async(req,res)=>{
  if(excluded(req))return res.json({disabled:true})
  const guestId=guest(req)
  if(!guestId)throw new RequestError('Start a guest session first.',401)
  const {eventId,sessionId,type,path,gameId}=req.body
  if(!uuid.test(eventId||'')||!uuid.test(sessionId||'')||!types.includes(type)||!publicPath(path))throw new RequestError('Invalid activity event.')
  const game=gameId&&catalogue.get(gameId)
  if(type!=='page_view'&&(!game||((type==='game_start'||type==='game_click')&&!game.online)))throw new RequestError('Unknown game or event.')
  let source='Direct'
  try{const host=new URL(req.body.referrer).hostname;if(!['smartxapp-studio.vercel.app','smart-axis.vercel.app'].includes(host))source=host.slice(0,120)}catch{ /* Store the hostname only; never search terms or URL parameters. */ }
  const now=new Date(),db=await getDb()
  const event={_id:eventId,guestId,sessionId,type,path,...(game?{gameId:game.id}:{}),source,createdAt:now,expiresAt:new Date(+now+90*day)}
  try{await db.collection('trafficEvents').insertOne(event)}catch(error){if(error.code!==11000)throw error;return res.json({ok:true,duplicate:true})}
  await db.collection('guests').updateOne({_id:guestId},{$setOnInsert:{firstSeen:now,device:'Unknown'},$set:{lastSeen:now,lastPath:path,expiresAt:new Date(+now+180*day)}},{upsert:true})
  res.status(201).json({ok:true})
 })
 app.post('/api/traffic/forget',async(req,res)=>{
  const id=guest(req)
  if(id){const db=await getDb();await Promise.all([db.collection('guests').deleteOne({_id:id}),db.collection('trafficEvents').deleteMany({guestId:id})])}
  res.clearCookie('sx_guest',{...cookie,maxAge:undefined}).json({ok:true})
 })
 app.get('/api/admin/traffic',auth,async(req,res)=>{
  const days=[7,30,90].includes(Number(req.query.days))?Number(req.query.days):30
  const end=new Date(),today=new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth(),end.getUTCDate())),start=new Date(+today-(days-1)*day)
  const match={createdAt:{$gte:start,$lte:end}},db=req.db,page=Math.max(1,Math.min(10000,parseInt(req.query.page,10)||1))
  const [results,newGuests,guests,totalGuests,todayNew,todayVisitors,returningGuests]=await Promise.all([
   db.collection('trafficEvents').aggregate([{$match:match},{$facet:{
    totals:[{$group:{_id:null,guests:{$addToSet:'$guestId'},sessions:{$addToSet:{$concat:['$guestId',':','$sessionId']}},pageViews:{$sum:{$cond:[{$eq:['$type','page_view']},1,0]}},clicks:{$sum:{$cond:[{$eq:['$type','game_click']},1,0]}},starts:{$sum:{$cond:[{$eq:['$type','game_start']},1,0]}},storeClicks:{$sum:{$cond:[{$eq:['$type','store_click']},1,0]}}}},{$project:{_id:0,visitors:{$size:'$guests'},sessions:{$size:'$sessions'},pageViews:1,clicks:1,starts:1,storeClicks:1}}],
    games:[{$match:{gameId:{$exists:true}}},{$group:{_id:'$gameId',visitors:{$addToSet:'$guestId'},clicks:{$sum:{$cond:[{$eq:['$type','game_click']},1,0]}},starts:{$sum:{$cond:[{$eq:['$type','game_start']},1,0]}},storeClicks:{$sum:{$cond:[{$eq:['$type','store_click']},1,0]}}}},{$project:{_id:1,visitors:{$size:'$visitors'},clicks:1,starts:1,storeClicks:1,totalClicks:{$add:['$clicks','$storeClicks']}}},{$sort:{totalClicks:-1,starts:-1,_id:1}}],
    daily:[{$group:{_id:{$dateToString:{date:'$createdAt',format:'%Y-%m-%d',timezone:'UTC'}},views:{$sum:{$cond:[{$eq:['$type','page_view']},1,0]}},starts:{$sum:{$cond:[{$eq:['$type','game_start']},1,0]}}}},{$sort:{_id:1}}],
    pages:[{$match:{type:'page_view'}},{$group:{_id:'$path',views:{$sum:1}}},{$sort:{views:-1}},{$limit:20}],
    sources:[{$match:{type:'page_view'}},{$group:{_id:'$source',views:{$sum:1}}},{$sort:{views:-1}},{$limit:15}]
   }}]).toArray(),
   db.collection('guests').countDocuments({firstSeen:{$gte:start,$lte:end}}),
   db.collection('guests').find({},{projection:{expiresAt:0}}).sort({lastSeen:-1}).skip((page-1)*20).limit(20).toArray(),
   db.collection('guests').countDocuments(),
   db.collection('guests').countDocuments({firstSeen:{$gte:today,$lte:end}}),
   db.collection('guests').countDocuments({lastSeen:{$gte:today,$lte:end}}),
   db.collection('guests').countDocuments({firstSeen:{$lt:start},lastSeen:{$gte:start,$lte:end}})
  ])
  const result=results[0]||{}
  res.json({days,start,end,timezone:'UTC',totals:{visitors:0,sessions:0,pageViews:0,clicks:0,starts:0,storeClicks:0,...result.totals?.[0],newGuests,totalUsers:totalGuests,todayNew,todayVisitors,returningGuests},games:(result.games||[]).map(g=>({...g,title:catalogue.get(g._id)?.browserTitle||catalogue.get(g._id)?.title||g._id})),daily:result.daily||[],pages:result.pages||[],sources:result.sources||[],guests:guests.map(({_id,...g})=>({id:_id,...g})),page,totalGuests,pagesCount:Math.max(1,Math.ceil(totalGuests/20)),generatedAt:new Date()})
 })
 app.get('/api/admin/google-reports',auth,async(req,res)=>res.json(await googleReports(Number(req.query.days))))
}
