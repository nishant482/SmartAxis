import { cp, readFile, writeFile, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
const source=path.resolve(process.argv[2]||'C:/Users/DELL/OneDrive/Desktop/MAGNATIC')
const sourceBuild=path.join(source,'build/web')
const destination=path.resolve('public/playable/magnet-shift')
await stat(path.join(sourceBuild,'main.dart.js'))
await mkdir(destination,{recursive:true})
// Copy only public runtime files. Do not modify the original game project.
for(const name of ['assets','canvaskit','icons','index.html','flutter.js','flutter_bootstrap.js','main.dart.js','manifest.json','favicon.png','version.json']){
 await cp(path.join(sourceBuild,name),path.join(destination,name),{recursive:true,force:true})
}
const startup='<div id="game-startup" role="status" style="position:fixed;inset:0;display:grid;place-items:center;color:#bfe7e7;font:14px sans-serif;background:#091721;z-index:10"><div style="text-align:center">Opening the laboratory...<p style="font-size:11px;color:#729a9f">First load may take a moment.</p></div></div>'
let html=await readFile(path.join(destination,'index.html'),'utf8')
html=html.replace(/<base href="[^"]*">/,'<base href="/playable/magnet-shift/">')
html=html.replace('<meta charset="UTF-8">','<meta charset="UTF-8">\n<meta name="robots" content="noindex, follow">\n<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">')
html=html.replace('<body>','<body style="margin:0;background:#091721">\n'+startup)
await writeFile(path.join(destination,'index.html'),html)
let bootstrap=await readFile(path.join(destination,'flutter_bootstrap.js'),'utf8')
const entry=bootstrap.lastIndexOf('_flutter.loader.load(')
if(entry<0)throw new Error('Unsupported Flutter bootstrap. Inspect the build before importing.')
bootstrap=bootstrap.slice(0,entry)+`const gameConfig={canvasKitBaseUrl:'/playable/magnet-shift/canvaskit/',entrypointBaseUrl:'/playable/magnet-shift/'};
_flutter.loader.load({config:gameConfig,onEntrypointLoaded:async function(engine){try{const runner=await engine.initializeEngine(gameConfig);await runner.runApp();document.getElementById('game-startup')?.remove();}catch(error){document.getElementById('game-startup').textContent='The game could not start. Please refresh to try again.';console.error(error);}}}).catch(function(error){document.getElementById('game-startup').textContent='Could not load the game. Check your connection and refresh.';console.error(error);});\n`
await writeFile(path.join(destination,'flutter_bootstrap.js'),bootstrap)
const {default:sharp}=await import('sharp')
await mkdir('public/games',{recursive:true})
await sharp(path.join(source,'assets/art/magnetic-lab.jpg')).resize({width:1400,withoutEnlargement:true}).webp({quality:85}).toFile('public/games/magnet-shift.webp')
console.log('Imported MAGNET SHIFT browser build. Original project unchanged.')
