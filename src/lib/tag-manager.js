import { privateAnalyticsPath } from './clarity.js'

export const tagManagerId=String(import.meta.env?.VITE_GTM_CONTAINER_ID||'').trim()
let inserted=false
export function tagManagerAllowed({id,production,hostname,path}){
 return Boolean(production&&/^GTM-[A-Z0-9]{4,20}$/.test(id||'')&&['smartxapp-studio.vercel.app','smart-axis.vercel.app'].includes(hostname)&&!privateAnalyticsPath(path))
}
export function initializeTagManager(path,options={}){
 if(typeof window==='undefined'||typeof document==='undefined')return false
 const id=options.id??tagManagerId
 if(!tagManagerAllowed({id,production:options.production??Boolean(import.meta.env?.PROD),hostname:window.location.hostname,path}))return false
 if(inserted)return true
 window.dataLayer=window.dataLayer||[]
 window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'})
 const script=document.createElement('script')
 script.id='google-tag-manager';script.async=true
 script.src='https://www.googletagmanager.com/gtm.js?id='+id
 script.onerror=()=>{inserted=false;script.remove()}
 inserted=true;document.head.appendChild(script)
 return true
}
export function tagManagerNeedsDocument(path){return inserted&&privateAnalyticsPath(path)}
