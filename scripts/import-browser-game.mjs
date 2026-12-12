// Imports only compiled public runtime files, never a private source tree.
// Usage: node scripts/import-browser-game.mjs <slug> <Flutter build/web>
import {cp,mkdir,readFile,writeFile,stat} from 'node:fs/promises'
import path from 'node:path'
const [slug,sourceArg]=process.argv.slice(2)
if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug||'')||!sourceArg)throw Error('Provide a safe game slug and build/web directory.')
const source=path.resolve(sourceArg),destination=path.resolve('public/playable',slug)
await stat(path.join(source,'main.dart.js'))
await mkdir(destination,{recursive:true})
for(const name of ['assets','flutter.js','main.dart.js'])await cp(path.join(source,name),path.join(destination,name),{recursive:true,force:true})
try{await cp(path.join(source,'version.json'),path.join(destination,'version.json'))}catch(error){if(error.code!=='ENOENT')throw error}
// All games use the same Flutter engine as MAGNET SHIFT, so share its renderer.
let bootstrap=await readFile(path.join(source,'flutter_bootstrap.js'),'utf8')
const marker=bootstrap.lastIndexOf('_flutter.loader.load(')
if(marker<0)throw Error('Unrecognized Flutter bootstrap')
bootstrap=bootstrap.slice(0,marker)+`const config={canvasKitBaseUrl:'/playable/magnet-shift/canvaskit/',entrypointBaseUrl:'/playable/${slug}/'};
_flutter.loader.load({config,onEntrypointLoaded:async engine=>{try{const runner=await engine.initializeEngine(config);await runner.runApp();document.getElementById('game-startup')?.remove()}catch(error){document.getElementById('game-startup').textContent='Could not start the game. Please refresh and try again.';console.error(error)}}}).catch(error=>{document.getElementById('game-startup').textContent='Could not load the game. Check your connection and refresh.';console.error(error)});`
await writeFile(path.join(destination,'flutter_bootstrap.js'),bootstrap)
await writeFile(path.join(destination,'save-isolation.js'),`// Each iframe has its own realm; keep saves separate between games on this origin.
(()=>{const prefix='smartx:${slug}:';
for(const area of ['localStorage','sessionStorage']){try{const native=window[area],keys=()=>Object.keys(native).filter(key=>key.startsWith(prefix)).map(key=>key.slice(prefix.length));const methods={getItem:key=>native.getItem(prefix+key),setItem:(key,value)=>native.setItem(prefix+key,String(value)),removeItem:key=>native.removeItem(prefix+key),clear:()=>keys().forEach(key=>native.removeItem(prefix+key)),key:index=>keys()[index]??null};const storage=new Proxy(Object.create(null),{get:(_,key)=>key==='length'?keys().length:key in methods?methods[key]:typeof key==='string'?native.getItem(prefix+key):undefined,set:(_,key,value)=>{native.setItem(prefix+key,String(value));return true},deleteProperty:(_,key)=>{native.removeItem(prefix+key);return true},ownKeys:keys,getOwnPropertyDescriptor:(_,key)=>keys().includes(key)?{enumerable:true,configurable:true,value:native.getItem(prefix+key)}:undefined});Object.defineProperty(window,area,{value:storage,configurable:true});}catch(error){console.warn('Game storage unavailable',error)}}
if(window.IDBFactory){const open=IDBFactory.prototype.open,remove=IDBFactory.prototype.deleteDatabase;IDBFactory.prototype.open=function(name,...args){return open.call(this,prefix+name,...args)};IDBFactory.prototype.deleteDatabase=function(name){return remove.call(this,prefix+name)}}})();`)
await writeFile(path.join(destination,'index.html'),`<!doctype html><html lang="en"><head><base href="/playable/${slug}/"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,follow"><title>SmartXApp Studio — ${slug}</title></head><body style="margin:0;background:#f6f3ff"><div id="game-startup" role="status" style="position:fixed;inset:0;display:grid;place-items:center;font:14px sans-serif;color:#51436a">Loading your game…</div><script src="save-isolation.js"></script><script src="flutter_bootstrap.js" async></script></body></html>`)
console.log('Imported public runtime: '+slug)
