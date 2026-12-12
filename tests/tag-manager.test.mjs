import {test} from 'node:test'
import assert from 'node:assert/strict'
import {initializeTagManager,tagManagerAllowed,tagManagerNeedsDocument} from '../src/lib/tag-manager.js'

test('Tag Manager uses a real container only on production public pages',()=>{
 const config={id:'GTM-ABCD1234',production:true,hostname:'smartxapp-studio.vercel.app',path:'/play/chess'}
 assert.equal(tagManagerAllowed(config),true)
 for(const patch of [{id:''},{id:'G-5B8S4H1W11'},{id:'GTM-<script>'},{production:false},{hostname:'localhost'},{hostname:'preview.vercel.app'},{path:'/admin'},{path:'/contact'},{path:'/ADMIN/games?tab=games'}])assert.equal(tagManagerAllowed({...config,...patch}),false)
 assert.equal(initializeTagManager('/play'),false)
})
test('one GTM loader per document, retry after failure, private routes use fresh documents',()=>{
 const scripts=[]
 globalThis.window={location:{hostname:'smartxapp-studio.vercel.app'}}
 globalThis.document={createElement:()=>({remove(){this.removed=true}}),head:{appendChild:script=>scripts.push(script)}}
 try{
  const config={id:'GTM-ABCD1234',production:true}
  assert.equal(initializeTagManager('/admin',config),false)
  assert.equal(initializeTagManager('/play',config),true)
  assert.equal(initializeTagManager('/play/chess',config),true)
  assert.equal(scripts.length,1)
  assert.equal(scripts[0].src,'https://www.googletagmanager.com/gtm.js?id=GTM-ABCD1234')
  assert.equal(window.dataLayer[0].event,'gtm.js')
  assert.equal(tagManagerNeedsDocument('/contact'),true)
  assert.equal(tagManagerNeedsDocument('/admin/games'),true)
  assert.equal(tagManagerNeedsDocument('/games'),false)
  scripts[0].onerror();assert.equal(scripts[0].removed,true)
  assert.equal(initializeTagManager('/games',config),true);assert.equal(scripts.length,2)
 }finally{delete globalThis.window;delete globalThis.document}
})
