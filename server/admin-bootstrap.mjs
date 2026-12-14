// Recovery runs only from server environment settings, once per version.
// It does not expose a public password-reset endpoint or override later changes.
export async function initializeAdmin(db,env=process.env){
 const username=env.ADMIN_USERNAME||'admin',version=env.ADMIN_PASSWORD_RESET_VERSION
 const recoveryHash=env.ADMIN_PASSWORD_RESET_HASH
 if(version&&(!/^[A-Za-z0-9_-]{8,100}$/.test(version)||!/^([a-f\d]{32}):([a-f\d]{128})$/i.test(recoveryHash||'')))throw new Error('Invalid admin recovery configuration')
 const hash=version?recoveryHash:env.ADMIN_PASSWORD_HASH
 if(!hash)return
 await db.collection('admins').updateOne({username},{$setOnInsert:{passwordHash:hash,createdAt:new Date()}},{upsert:true})
 if(!version)return
 const recovered=await db.collection('admins').findOneAndUpdate({username,passwordResetVersion:{$ne:version}},{$set:{passwordHash:recoveryHash,passwordResetVersion:version,updatedAt:new Date()}})
 if(recovered){await db.collection('sessions').deleteMany({adminId:recovered._id});console.log('Administrator password recovery completed; prior sessions revoked.')}
}
