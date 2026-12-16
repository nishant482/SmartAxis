import sharp from 'sharp'
import {mkdir,writeFile,stat} from 'node:fs/promises'
import path from 'node:path'
import {studioGames} from '../src/data/games.js'
const root=path.resolve('public'),out=path.join(root,'games/responsive')
await mkdir(out,{recursive:true})
const icons=new Set(studioGames.flatMap(game=>[game.image,game.browserImage]).filter(Boolean))
const sources=[...new Set([...studioGames.flatMap(game=>[game.featureGraphic||game.cover||game.image,game.browserFeatureGraphic]).filter(Boolean),...icons])]
const manifest={};let originalBytes=0,smallBytes=0
for(const [index,source] of sources.entries()){
 const file=path.resolve(root,'.'+source)
 if(!file.startsWith(root+path.sep))throw new Error('Invalid artwork source')
 const metadata=await sharp(file).metadata(),variants=[]
 originalBytes+=(await stat(file)).size
 for(const width of icons.has(source)?[48,96,144]:[320,640])if(metadata.width>width){
  const name='art-'+String(index+1).padStart(2,'0')+'-'+width+'.webp'
  const result=await sharp(file).resize({width,withoutEnlargement:true}).webp({quality:80,effort:5}).toBuffer()
  await writeFile(path.join(out,name),result)
  if(width===(icons.has(source)?48:320))smallBytes+=result.length
  variants.push({src:'/games/responsive/'+name,width})
 }
 variants.push({src:source,width:metadata.width})
 manifest[source]={width:metadata.width,height:metadata.height,srcSet:variants.map(v=>v.src+' '+v.width+'w').join(', ')}
}
await writeFile('src/data/game-art.json',JSON.stringify(manifest,null,2)+'\n')
console.log(JSON.stringify({artworks:sources.length,originalBytes,smallBytes,note:'Aggregate sources vs smallest variants, not a measured page transfer total.'}))
