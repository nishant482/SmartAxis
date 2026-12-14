import {randomUUID,createHmac,timingSafeEqual} from 'node:crypto'
import {ObjectId} from 'mongodb'
import rateLimit from 'express-rate-limit'
import {browserGames} from '../src/data/games.js'

const games=new Map(browserGames.map(game=>[game.id,game])),day=86400000
const uuid=/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i
const publicReview=review=>({id:review._id.toString(),name:review.name,rating:review.rating,text:review.text,publishedAt:review.publishedAt})
export function registerReviews(app,{getDb,auth,production,RequestError,text,databaseConfigured,secret=process.env.GUEST_COOKIE_SECRET||process.env.MONGODB_URI||randomUUID()}){
 const cookie={httpOnly:true,secure:production,sameSite:'lax',path:'/api/reviews',maxAge:180*day}
 const sign=value=>createHmac('sha256',secret).update('reviews:'+value).digest('hex')
 function equal(value,expected){return /^[a-f\d]{64}$/.test(value||'')&&timingSafeEqual(Buffer.from(value,'hex'),Buffer.from(expected,'hex'))}
 function player(req){const value=(req.headers.cookie||'').match(/(?:^|;\s*)sx_reviewer=([^;]+)/)?.[1]||'';const [id,signature]=value.split('.');return uuid.test(id||'')&&equal(signature,sign(id))?id:null}
 const owner=id=>sign('owner:'+id)
 function gameFor(id){const game=games.get(id);if(!game)throw new RequestError('Browser game not found.',404);return game}
 function verifyTicket(ticket,id,gameId){
  if(typeof ticket!=='string'||ticket.length>1500||ticket.split('.').length!==2)return false
  const [payload,signature]=ticket.split('.')
  if(!equal(signature,sign(id+':'+payload)))return false
  try{const data=JSON.parse(Buffer.from(payload,'base64url'));return data.gameId===gameId&&Number.isSafeInteger(data.expires)&&data.expires>Date.now()&&data.expires<=Date.now()+day+60000}catch{return false}
 }
 const playLimit=rateLimit({windowMs:15*60000,limit:40,standardHeaders:'draft-8',legacyHeaders:false,message:{error:'Too many review sessions. Please try later.'}})
 const submitLimit=rateLimit({windowMs:60*60000,limit:12,standardHeaders:'draft-8',legacyHeaders:false,message:{error:'Too many review submissions. Please try again later.'}})
 app.post('/api/reviews/play',playLimit,async(req,res)=>{
  gameFor(req.body.gameId)
  const id=player(req)||randomUUID(),payload=Buffer.from(JSON.stringify({gameId:req.body.gameId,expires:Date.now()+day,nonce:randomUUID()})).toString('base64url')
  res.cookie('sx_reviewer',id+'.'+sign(id),cookie).json({ticket:payload+'.'+sign(id+':'+payload)})
 })
 app.post('/api/reviews/forget',async(req,res)=>{
  const id=player(req)
  if(id){const db=await getDb();await db.collection('gameReviews').deleteMany({reviewerHash:owner(id)})}
  res.clearCookie('sx_reviewer',{...cookie,maxAge:undefined}).json({ok:true})
 })
 app.get('/api/reviews/:gameId',async(req,res)=>{
  const game=gameFor(req.params.gameId),page=Math.max(1,Math.min(10000,parseInt(req.query.page,10)||1))
  if(!databaseConfigured)return res.json({reviews:[],summary:{count:0,average:0},mine:null,page,pages:1})
  const db=await getDb(),id=player(req),filter={gameId:game.id,status:'approved'}
  const [reviews,stats,mine]=await Promise.all([
   db.collection('gameReviews').find(filter,{projection:{name:1,rating:1,text:1,publishedAt:1}}).sort({publishedAt:-1,_id:-1}).skip((page-1)*10).limit(10).toArray(),
   db.collection('gameReviews').aggregate([{$match:filter},{$group:{_id:null,count:{$sum:1},average:{$avg:'$rating'}}}]).toArray(),
   id?db.collection('gameReviews').findOne({gameId:game.id,reviewerHash:owner(id)},{projection:{status:1}}):null
  ])
  const summary={count:stats[0]?.count||0,average:stats[0]?.average||0}
  res.json({reviews:reviews.map(publicReview),summary,mine:mine?{status:mine.status}:null,page,pages:Math.max(1,Math.ceil(summary.count/10))})
 })
 app.post('/api/reviews/:gameId',submitLimit,async(req,res)=>{
  const game=gameFor(req.params.gameId),id=player(req)
  if(!id||!verifyTicket(req.body.ticket,id,game.id))throw new RequestError('Open the game and use Write a review to begin.',403)
  const name=text(req.body.name||'Guest player','Display name',1,40),comment=text(req.body.text,'Review',10,1000),rating=req.body.rating
  if(!Number.isInteger(rating)||rating<1||rating>5)throw new RequestError('Choose a rating from 1 to 5.')
  const db=await getDb(),now=new Date()
  try{
   const result=await db.collection('gameReviews').insertOne({gameId:game.id,reviewerHash:owner(id),name,text:comment,rating,status:'pending',createdAt:now,updatedAt:now})
   res.status(201).json({id:result.insertedId.toString(),status:'pending',message:'Thank you. Your review was sent to the admin and will appear here only after approval.'})
  }catch(error){if(error.code!==11000)throw error;throw new RequestError('This browser has already submitted a review for this game.',409)}
 })
 app.get('/api/admin/reviews',auth,async(req,res)=>{
  const status=String(req.query.status||'pending'),gameId=String(req.query.gameId||''),page=Math.max(1,Math.min(10000,parseInt(req.query.page,10)||1))
  if(!['pending','approved','rejected','all'].includes(status))throw new RequestError('Invalid review status.')
  if(gameId)gameFor(gameId)
  const filter={...(status==='all'?{}:{status}),...(gameId?{gameId}:{})}
  const [reviews,total,counts]=await Promise.all([
   req.db.collection('gameReviews').find(filter,{projection:{reviewerHash:0,moderatedBy:0}}).sort({createdAt:-1,_id:-1}).skip((page-1)*20).limit(20).toArray(),
   req.db.collection('gameReviews').countDocuments(filter),
   req.db.collection('gameReviews').aggregate([{$match:gameId?{gameId}:{}},{$group:{_id:'$status',count:{$sum:1}}}]).toArray()
  ])
  res.json({reviews:reviews.map(({_id,...review})=>({...review,id:_id.toString(),gameTitle:games.get(review.gameId)?.browserTitle||games.get(review.gameId)?.title})),total,page,pages:Math.max(1,Math.ceil(total/20)),counts:{pending:0,approved:0,rejected:0,...Object.fromEntries(counts.map(row=>[row._id,row.count]))},games:browserGames.map(game=>({id:game.id,title:game.browserTitle||game.title}))})
 })
 app.patch('/api/admin/reviews/:id',auth,async(req,res)=>{
  if(!ObjectId.isValid(req.params.id)||!['pending','approved','rejected'].includes(req.body.status))throw new RequestError('Invalid review or moderation status.')
  const now=new Date(),result=await req.db.collection('gameReviews').updateOne({_id:new ObjectId(req.params.id)},{$set:{status:req.body.status,updatedAt:now,moderatedAt:now,moderatedBy:req.adminId,...(req.body.status==='approved'?{publishedAt:now}:{})}})
  if(!result.matchedCount)throw new RequestError('Review not found.',404)
  res.json({ok:true})
 })
 app.delete('/api/admin/reviews/:id',auth,async(req,res)=>{
  if(!ObjectId.isValid(req.params.id))throw new RequestError('Review not found.',404)
  const result=await req.db.collection('gameReviews').deleteOne({_id:new ObjectId(req.params.id)})
  if(!result.deletedCount)throw new RequestError('Review not found.',404)
  res.json({ok:true})
 })
}
