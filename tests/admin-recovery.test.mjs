import {test} from 'node:test'
import assert from 'node:assert/strict'
import {MongoMemoryServer} from 'mongodb-memory-server-core'
import {MongoClient} from 'mongodb'
import {initializeAdmin} from '../server/admin-bootstrap.mjs'
import {passwordHash} from '../server/app.mjs'
test('server-only recovery changes one admin once and revokes only their sessions',async()=>{
 const memory=await MongoMemoryServer.create({binary:{downloadDir:'qa/mongodb-binaries'}}),client=new MongoClient(memory.getUri())
 try{
  await client.connect();const db=client.db('recovery_test'),originalHash=await passwordHash('original-test-password'),resetHash=await passwordHash('reset-test-password'),laterHash=await passwordHash('later-test-password')
  await initializeAdmin(db,{ADMIN_USERNAME:'admin',ADMIN_PASSWORD_HASH:originalHash})
  const admin=await db.collection('admins').findOne({username:'admin'})
  const other=(await db.collection('admins').insertOne({username:'other',passwordHash:originalHash})).insertedId
  await db.collection('sessions').insertMany([{_id:'old',adminId:admin._id},{_id:'unrelated',adminId:other}])
  const env={ADMIN_USERNAME:'admin',ADMIN_PASSWORD_RESET_HASH:resetHash,ADMIN_PASSWORD_RESET_VERSION:'recovery-test-1'}
  await initializeAdmin(db,env)
  assert.equal((await db.collection('admins').findOne({username:'admin'})).passwordHash,resetHash)
  assert.equal(await db.collection('sessions').countDocuments({adminId:admin._id}),0)
  assert.equal(await db.collection('sessions').countDocuments({adminId:other}),1)
  await db.collection('admins').updateOne({_id:admin._id},{$set:{passwordHash:laterHash}})
  await db.collection('sessions').insertOne({_id:'new',adminId:admin._id})
  await initializeAdmin(db,env)
  assert.equal((await db.collection('admins').findOne({username:'admin'})).passwordHash,laterHash)
  assert.equal(await db.collection('sessions').countDocuments({adminId:admin._id}),1)
  await assert.rejects(initializeAdmin(db,{...env,ADMIN_PASSWORD_RESET_HASH:'invalid'}),/Invalid admin recovery/)
 }finally{await client.close();await memory.stop()}
})
