import { catalogueApps } from './portfolio.js'
export const magnetShift={id:'magnet-shift',title:'MAGNET SHIFT',genre:'Physics',platform:'Browser',description:'Pull. Push. Escape. Solve 30 magnetic physics puzzles across three worlds.',image:'/games/magnet-shift.webp',online:true,category:'Physics'}
const categories={'fruit-drop':'Merge','block-blast':'Puzzle','number-puzzle':'Puzzle','emoji-puzzle':'Puzzle','guess-emoji':'Puzzle','fruit-cutting':'Arcade','knife-hit':'Arcade','arrow-puzzle':'Puzzle','roll-dice':'Board'}
export const studioGames=[magnetShift,...catalogueApps.filter(app=>app.genre==='Games').map(app=>({...app,platform:'Android',category:categories[app.id]||'Puzzle',online:false}))]
export const gameCategories=['All games','Puzzle','Physics','Merge','Arcade','Board']
