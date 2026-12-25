import {createSign} from 'node:crypto'
let tokenCache,reportCache=new Map()
async function accessToken(env,fetcher){
 if(tokenCache&&tokenCache.until>Date.now())return tokenCache.value
 const account=JSON.parse(env.GOOGLE_SERVICE_ACCOUNT_JSON)
 if(!account.client_email||!account.private_key)throw new Error('credentials')
 const now=Math.floor(Date.now()/1000),encode=value=>Buffer.from(JSON.stringify(value)).toString('base64url')
 const unsigned=encode({alg:'RS256',typ:'JWT'})+'.'+encode({iss:account.client_email,scope:'https://www.googleapis.com/auth/analytics.readonly https://www.googleapis.com/auth/webmasters.readonly',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600})
 const signature=createSign('RSA-SHA256').update(unsigned).sign(account.private_key,'base64url')
 const response=await fetcher('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:unsigned+'.'+signature}),signal:AbortSignal.timeout(10000)})
 const result=await response.json()
 if(!response.ok||!result.access_token)throw new Error('authorization')
 tokenCache={value:result.access_token,until:Date.now()+Math.min(Number(result.expires_in)||3600,3600)*1000-60000}
 return result.access_token
}
export async function googleReports(requestedDays,{env=process.env,fetcher=fetch}={}){
 const days=[7,30,90].includes(requestedDays)?requestedDays:30
 if(!env.GOOGLE_SERVICE_ACCOUNT_JSON)return {connected:false,message:'Google API access is not connected. Your Chrome sign-in does not grant this server access.',analytics:{status:'not_connected'},search:{status:'not_connected'}}
 if(reportCache.get(days)?.until>Date.now())return reportCache.get(days).data
 const date=n=>new Date(Date.now()-n*86400000).toISOString().slice(0,10),startDate=date(days),endDate=date(1)
 let token
 try{token=await accessToken(env,fetcher)}catch{return {connected:false,message:'Google authorization failed. Check the server service-account credentials.',analytics:{status:'error'},search:{status:'error'}}}
 async function post(url,body){
  const response=await fetcher(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(10000)})
  if(!response.ok)throw new Error(String(response.status))
  return response.json()
 }
 const ga=async()=>{
  const property=env.GA4_PROPERTY_ID||'555038237'
  if(!/^\d+$/.test(property))throw new Error('property')
  const run=(dimensions,metrics)=>post(`https://analyticsdata.googleapis.com/v1beta/properties/${property}:runReport`,{dateRanges:[{startDate,endDate}],dimensions:dimensions.map(name=>({name})),metrics:metrics.map(name=>({name})),orderBys:[{metric:{metricName:metrics[0]},desc:true}],limit:20})
  const [totals,countries,channels]=await Promise.all([run([],['activeUsers','sessions','screenPageViews']),run(['country'],['activeUsers']),run(['sessionDefaultChannelGroup'],['sessions'])])
  return {status:'connected',property,totals:totals.rows?.[0]?.metricValues?.map(v=>Number(v.value))||[0,0,0],countries:(countries.rows||[]).map(r=>({name:r.dimensionValues[0].value,value:Number(r.metricValues[0].value)})),channels:(channels.rows||[]).map(r=>({name:r.dimensionValues[0].value,value:Number(r.metricValues[0].value)}))}
 }
 const search=async()=>{
  const site=env.SEARCH_CONSOLE_SITE_URL||'https://smartaxis-studio.vercel.app/'
  const run=dimensions=>post(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,{startDate,endDate,dimensions,type:'web',dataState:'final',rowLimit:20})
  const [totals,queries,pages,countries]=await Promise.all([run([]),run(['query']),run(['page']),run(['country'])])
  return {status:'connected',site,totals:totals.rows?.[0]||null,queries:queries.rows||[],pages:pages.rows||[],countries:countries.rows||[]}
 }
 const [a,s]=await Promise.allSettled([ga(),search()])
 const result={connected:true,startDate,endDate,generatedAt:new Date(),analytics:a.status==='fulfilled'?a.value:{status:'error',message:'Analytics report unavailable. Enable the Data API and grant this service account Viewer access to the property.'},search:s.status==='fulfilled'?s.value:{status:'error',message:'Search report unavailable. Enable the Search Console API and grant this service account access to the property.'}}
 if(a.status==='fulfilled'&&s.status==='fulfilled')reportCache.set(days,{until:Date.now()+300000,data:result})
 return result
}
