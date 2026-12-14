import {androidGames,browserGames} from '../src/data/games.js'

const day=86400000
const catalogue=[...new Map([...androidGames,...browserGames].map(game=>[game.id,game])).values()]
const count=type=>({$sum:{$cond:[{$eq:['$type',type]},1,0]}})
const distinct=condition=>({$addToSet:{$cond:[condition,'$guestId',null]}})
const size=field=>({$size:{$setDifference:[field,[null]]}})
const visits={$in:['$type',['page_view','game_start']]}
const inferGame={$set:{gameId:{$cond:[{$eq:['$type','page_view']},{$switch:{branches:browserGames.map(game=>({case:{$eq:['$path',game.playPath]},then:game.id})),default:null}},'$gameId']}}}

export function reportPeriod(value){
 const days=[7,30,90].includes(Number(value))?Number(value):30
 const end=new Date(),today=new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth(),end.getUTCDate()))
 return {days,end,today,start:new Date(+today-(days-1)*day)}
}
const gameGroup={_id:'$gameId',visitorIds:distinct(visits),playerIds:distinct({$eq:['$type','game_start']}),storeIds:distinct({$eq:['$type','store_click']}),clicks:count('game_click'),starts:count('game_start'),pageViews:count('page_view'),storeClicks:count('store_click'),lastActivity:{$max:'$createdAt'}}
const gameProject={_id:1,visitors:size('$visitorIds'),players:size('$playerIds'),storeUsers:size('$storeIds'),clicks:1,starts:1,pageViews:1,storeClicks:1,lastActivity:1,totalClicks:{$add:['$clicks','$storeClicks']}}

export async function trafficReport(db,query){
 const {days,start,end,today}=reportPeriod(query.days)
 const page=Math.max(1,Math.min(10000,parseInt(query.page,10)||1))
 const match={createdAt:{$gte:start,$lte:end}}
 const [results,newGuests,guests,totalGuests,todayNew,todayVisitors,returningGuests]=await Promise.all([
  db.collection('trafficEvents').aggregate([{$match:match},inferGame,{$facet:{
   totals:[{$group:{_id:null,guests:{$addToSet:'$guestId'},sessions:{$addToSet:{$concat:['$guestId',':','$sessionId']}},playerIds:distinct({$eq:['$type','game_start']}),pageViews:count('page_view'),clicks:count('game_click'),starts:count('game_start'),storeClicks:count('store_click')}},{$project:{_id:0,visitors:{$size:'$guests'},sessions:{$size:'$sessions'},players:size('$playerIds'),pageViews:1,clicks:1,starts:1,storeClicks:1}}],
   games:[{$match:{gameId:{$type:'string'}}},{$group:gameGroup},{$project:gameProject}],
   daily:[{$group:{_id:{$dateToString:{date:'$createdAt',format:'%Y-%m-%d',timezone:'UTC'}},views:count('page_view'),starts:count('game_start')}},{$sort:{_id:1}}],
   pages:[{$match:{type:'page_view'}},{$group:{_id:'$path',views:{$sum:1}}},{$sort:{views:-1,_id:1}},{$limit:20}],
   sources:[{$match:{type:'page_view'}},{$group:{_id:'$source',views:{$sum:1}}},{$sort:{views:-1,_id:1}},{$limit:15}]
  }}]).toArray(),
  db.collection('guests').countDocuments({firstSeen:{$gte:start,$lte:end}}),
  db.collection('guests').find({},{projection:{expiresAt:0}}).sort({lastSeen:-1}).skip((page-1)*20).limit(20).toArray(),
  db.collection('guests').countDocuments(),
  db.collection('guests').countDocuments({firstSeen:{$gte:today,$lte:end}}),
  db.collection('guests').countDocuments({lastSeen:{$gte:today,$lte:end}}),
  db.collection('guests').countDocuments({firstSeen:{$lt:start},lastSeen:{$gte:start,$lte:end}})
 ])
 const result=results[0]||{},statistics=new Map((result.games||[]).map(row=>[row._id,row]))
 const games=catalogue.map(game=>({
  _id:game.id,title:game.browserTitle||game.title,storeTitle:game.title,image:game.browserImage||game.image,
  category:game.category,online:Boolean(game.online),playPath:game.playPath||null,storeLink:game.link||null,
  visitors:0,players:0,storeUsers:0,clicks:0,starts:0,pageViews:0,storeClicks:0,totalClicks:0,lastActivity:null,
  ...statistics.get(game.id),
 })).sort((a,b)=>b.visitors-a.visitors||b.starts-a.starts||a.title.localeCompare(b.title))
 const dailyMap=new Map((result.daily||[]).map(row=>[row._id,row]))
 const daily=Array.from({length:days},(_,i)=>{const date=new Date(+start+i*day).toISOString().slice(0,10);return dailyMap.get(date)||{_id:date,views:0,starts:0}})
 return {days,start,end,timezone:'UTC',totals:{visitors:0,sessions:0,players:0,pageViews:0,clicks:0,starts:0,storeClicks:0,...result.totals?.[0],newGuests,totalUsers:totalGuests,todayNew,todayVisitors,returningGuests},games,daily,pages:result.pages||[],sources:result.sources||[],guests:guests.map(({_id,...guest})=>({id:_id,...guest})),page,totalGuests,pagesCount:Math.max(1,Math.ceil(totalGuests/20)),generatedAt:new Date()}
}

export async function gameTrafficReport(db,id,query){
 const game=catalogue.find(game=>game.id===id&&game.online)
 if(!game)return null
 const {days,start,end}=reportPeriod(query.days),page=Math.max(1,Math.min(10000,parseInt(query.page,10)||1))
 const [result]=await db.collection('trafficEvents').aggregate([
  {$match:{createdAt:{$gte:start,$lte:end}}},inferGame,{$match:{gameId:id,type:{$in:['page_view','game_start']}}},
  {$facet:{
   guests:[{$group:{_id:'$guestId',visits:count('page_view'),starts:count('game_start'),lastSeen:{$max:'$createdAt'}}},{$sort:{lastSeen:-1,_id:1}},{$skip:(page-1)*20},{$limit:20},{$lookup:{from:'guests',localField:'_id',foreignField:'_id',as:'guest'}},{$project:{_id:0,id:'$_id',visits:1,starts:1,lastSeen:1,device:{$ifNull:[{$arrayElemAt:['$guest.device',0]},'Unknown']}}}],
   total:[{$group:{_id:'$guestId'}},{$count:'count'}],
   daily:[{$group:{_id:{$dateToString:{date:'$createdAt',format:'%Y-%m-%d',timezone:'UTC'}},visitorIds:{$addToSet:'$guestId'},starts:count('game_start'),visits:count('page_view')}},{$project:{_id:1,visitors:{$size:'$visitorIds'},starts:1,visits:1}},{$sort:{_id:1}}]
  }}
 ]).toArray()
 const total=result?.total?.[0]?.count||0
 return {game:{id:game.id,title:game.browserTitle||game.title,image:game.browserImage||game.image},days,start,end,page,total,pages:Math.max(1,Math.ceil(total/20)),guests:result?.guests||[],daily:result?.daily||[]}
}
