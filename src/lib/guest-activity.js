import {androidGames,browserGames} from '../data/games'
let guestPromise,queue=Promise.resolve(),lastPath='',listening=false
const browserByPath=new Map(browserGames.map(g=>[g.playPath,g]))
const storeByPackage=new Map(androidGames.map(g=>[new URL(g.link).searchParams.get('id'),g]))
function allowed(){
 if(typeof window==='undefined'||!import.meta.env.PROD||!['smartxapp-studio.vercel.app','smart-axis.vercel.app'].includes(location.hostname))return false
 try{return localStorage.getItem('sx-activity-disabled')!=='1'&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl&&!/^\/(admin|contact)(\/|$)/.test(location.pathname)}catch{return false}
}
function session(){
 try{const saved=JSON.parse(sessionStorage.getItem('sx-activity-session')||'null');const current=saved&&Date.now()-saved.last<1800000?saved:{id:crypto.randomUUID()};current.last=Date.now();sessionStorage.setItem('sx-activity-session',JSON.stringify(current));return current.id}catch{return null}
}
async function request(path,body){
 const response=await fetch('/api/traffic/'+path,{method:'POST',credentials:'same-origin',keepalive:true,headers:{'Content-Type':'application/json','X-Requested-With':'SmartAxis'},body:JSON.stringify(body)})
 if(!response.ok)throw new Error('Activity unavailable')
 return response.json()
}
export function trackActivity(type,gameId,path=location.pathname){
 if(!allowed())return
 if(type!=='page_view'){
  if(typeof window.gtag==='function')window.gtag('event',type,{game_id:gameId,page_path:path})
  else if(Array.isArray(window.dataLayer))window.dataLayer.push({event:type,game_id:gameId,page_path:path})
 }
 const sessionId=session()
 if(!sessionId)return
 const event={eventId:crypto.randomUUID(),sessionId,type,path,gameId,referrer:document.referrer}
 queue=queue.then(async()=>{
  if(!allowed())return
  guestPromise??=request('guest',{}).catch(error=>{guestPromise=null;throw error})
  const guest=await guestPromise
  if(!guest.disabled&&allowed())await request('events',event)
 }).catch(()=>{ /* Analytics must never interrupt navigation or gameplay. */ })
}
export function recordGuestPage(path){
 if(!allowed())return
 if(!listening){
  listening=true
  document.addEventListener('click',event=>{
   const anchor=event.target.closest?.('a[href]')
   if(!anchor)return
   let url;try{url=new URL(anchor.href,location.origin)}catch{return}
   if(url.origin===location.origin&&browserByPath.has(url.pathname)){trackActivity('game_click',browserByPath.get(url.pathname).id);return}
   if(url.hostname==='play.google.com'&&url.pathname==='/store/apps/details'){
    const game=storeByPackage.get(url.searchParams.get('id'));if(game)trackActivity('store_click',game.id)
   }
  })
 }
 if(lastPath===path)return
 lastPath=path
 trackActivity('page_view',undefined,path)
}
export function activityDisabled(){try{return localStorage.getItem('sx-activity-disabled')==='1'||navigator.doNotTrack==='1'||Boolean(navigator.globalPrivacyControl)}catch{return true}}
export function subscribeActivityPreference(notify){window.addEventListener('storage',notify);window.addEventListener('guest-privacy-change',notify);return()=>{window.removeEventListener('storage',notify);window.removeEventListener('guest-privacy-change',notify)}}
export async function disableActivity(){
 localStorage.setItem('sx-activity-disabled','1')
 window.dispatchEvent(new Event('guest-privacy-change'))
 await queue
 await request('forget',{})
 guestPromise=null
 sessionStorage.removeItem('sx-activity-session')
}
export function enableActivity(){localStorage.removeItem('sx-activity-disabled');window.dispatchEvent(new Event('guest-privacy-change'));lastPath='';recordGuestPage(location.pathname)}
