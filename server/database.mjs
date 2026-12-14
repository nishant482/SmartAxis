import { MongoClient } from 'mongodb'
import {initializeAdmin} from './admin-bootstrap.mjs'

let client
let db
let ready
function initialize() {
  if (client) return
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured')
  client=new MongoClient(process.env.MONGODB_URI,{serverSelectionTimeoutMS:10000,connectTimeoutMS:10000,maxPoolSize:10})
  db=client.db(process.env.MONGODB_DB || 'smartaxis')
}
export async function getDb() {
  initialize()
  if (!ready) ready=(async()=>{
    await client.connect()
    await Promise.all([
      db.collection('sessions').createIndex({expiresAt:1},{expireAfterSeconds:0}),
      db.collection('admins').createIndex({username:1},{unique:true}),
      db.collection('inquiries').createIndex({requestId:1},{unique:true,sparse:true}),
      db.collection('inquiries').createIndex({status:1,createdAt:-1}),
      db.collection('projects').createIndex({published:1,order:1,createdAt:-1}),
      db.collection('blogPosts').createIndex({slug:1},{unique:true}),
      db.collection('blogPosts').createIndex({published:1,category:1,publishedAt:-1}),
      db.collection('guests').createIndex({expiresAt:1},{expireAfterSeconds:0}),
      db.collection('guests').createIndex({lastSeen:-1}),
      db.collection('trafficEvents').createIndex({expiresAt:1},{expireAfterSeconds:0}),
      db.collection('trafficEvents').createIndex({createdAt:-1,type:1}),
      db.collection('trafficEvents').createIndex({guestId:1,createdAt:-1}),
      db.collection('gameReviews').createIndex({gameId:1,reviewerHash:1},{unique:true}),
      db.collection('gameReviews').createIndex({gameId:1,status:1,publishedAt:-1}),
      db.collection('gameReviews').createIndex({status:1,createdAt:-1}),
    ])
    await initializeAdmin(db)
    console.log('MongoDB connected; admin and indexes are ready.')
    return db
  })().catch(error=>{ready=null;throw error})
  return ready
}

export async function closeDatabase() { await client?.close(); ready=null; client=null }
