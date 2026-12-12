(()=>{// Level specs (mirrors lib/game/levels.dart; Flutter normally sends the spec).
const THEMES = ['downtown', 'beach', 'farm', 'winter', 'desert', 'candy', 'neon', 'mars'];
const LEVELS_PER_WORLD = 10;
const PATTERN = ['devour', 'battle', 'hunt', 'devour', 'boss', 'royale', 'hunt', 'devour', 'battle', 'boss'];

function levelFor(number) {
  const total = THEMES.length * LEVELS_PER_WORLD;
  const n = number - 1;
  const loop = Math.floor(n / total);
  const world = Math.floor(n / LEVELS_PER_WORLD) % THEMES.length;
  const index = n % LEVELS_PER_WORLD;
  const mode = PATTERN[index];
  const d = (world * LEVELS_PER_WORLD + index) / (total - 1) + loop * 0.25;
  const skill = Math.min(1, Math.max(0.3, 0.32 + d * 0.62));
  const blocks = world === 0 && index < 4 ? 4 : 5;
  const seed = number * 31;
  const base = { world, index, number, mode, botSkill: skill, blocks, seed };
  switch (mode) {
    case 'devour': {
      const richness = { downtown: 1.4, beach: 1.75, farm: 1.15, desert: 1.35, candy: 1.1, neon: 0.95, mars: 0.75, winter: 0.9 }[THEMES[world]] ?? 1;
      const b0 = blocks === 4 ? 0.24 : 0.17;
      const goal = Math.min(0.6, Math.max(0.15, (b0 + d * 0.14 + (index >= 7 ? 0.03 : 0)) * richness));
      return { ...base, time: 100, goal, bots: world >= 2 ? 2 : 0 };
    }
    case 'battle': return { ...base, time: 110, bots: 5 + (world >= 4 ? 1 : 0) };
    case 'hunt': return { ...base, time: index >= 6 ? 110 : 95, bots: 2 + (world >= 3 ? 1 : 0), huntBig: index >= 6 };
    case 'boss': return { ...base, time: 120, bots: 1, blocks: 5, bossLevel: (index >= 9 ? 8 : 7) + Math.floor(world / 3) + loop };
    case 'royale': return { ...base, time: 120, bots: 6, blocks: 5 };
    default: return { ...base, time: 110, bots: 5 };
  }
}

function arenaSpec(world, variant, seed) {
  const base = { world, index: -1, number: 0, blocks: 5, seed };
  switch (variant) {
    case 1: return { ...base, mode: 'devour', time: 120, goal: 0, bots: 0, botSkill: 0.6 };
    case 2: return { ...base, mode: 'royale', time: 150, bots: 8, botSkill: 0.7 };
    case 3: return { ...base, mode: 'endless', time: 0, bots: 5, botSkill: 0.6 };
    case 4: return { ...base, mode: 'timeattack', time: 90, bots: 0, botSkill: 0.6 };
    case 5: return { ...base, mode: 'infinity', time: 0, bots: 3, botSkill: 0.5 };
    default: return { ...base, mode: 'arena', time: 120, bots: 7, botSkill: 0.65 };
  }
}

try{if(!localStorage.getItem('cih_quality'))localStorage.setItem('cih_quality','low')}catch{}
const key='smartx:hole-in:progress';let saved={level:1,best:0};try{saved={...saved,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}let level=Math.max(1,Math.min(9999,Number(saved.level)||1));
const overlay=document.createElement('div');overlay.className='web-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');document.body.appendChild(overlay);
function screen(title,body,actions=[]){overlay.replaceChildren();const panel=document.createElement('div');panel.className='web-panel';const heading=document.createElement('h1');heading.textContent=title;panel.append(heading);const text=document.createElement('p');text.textContent=body;panel.append(text);for(const [label,action]of actions){const button=document.createElement('button');button.textContent=label;button.onclick=action;panel.append(button)}overlay.append(panel);overlay.hidden=false;panel.querySelector('button')?.focus()}
function hide(){overlay.hidden=true;document.getElementById('c').focus()}
function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
function start(){window.CIH.cmd({cmd:'start',spec:levelFor(level),skin:'classic',tutorial:level===1});hide()}
function pause(){window.CIH.cmd({cmd:'pause'});screen('Paused','Level '+level,[['Resume',()=>{window.CIH.cmd({cmd:'resume'});hide()}],['Restart',()=>{window.CIH.cmd({cmd:'restart'});hide()}]])}
window.CIHBridge={postMessage(raw){const event=JSON.parse(raw);if(event.type==='batch'){for(const item of event.e)this.postMessage(JSON.stringify(item));return}if(event.type==='loading')screen('Loading city…',Math.round(event.p||0)+'%');if(event.type==='ready'){start();const button=document.getElementById('pause');if(button){button.setAttribute('role','button');button.setAttribute('aria-label','Pause game');button.tabIndex=0;button.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pause()}})}}if(event.type==='pauseRequest')pause();if(event.type==='playerEaten')screen('Round over','Try a different route through the city.',[['Try again',()=>{window.CIH.cmd({cmd:'restart'});hide()}]]);if(event.type==='over'){const result=event.result||{};saved.best=Math.max(saved.best||0,result.score||0);if(result.win)saved.level=Math.max(saved.level||1,level+1);save();screen(result.win?'Level complete!':'Time for another try','Score: '+Math.round(result.score||0)+' · Stars: '+Math.round(result.stars||0),[[result.win?'Next level':'Try again',()=>{if(result.win)level++;start()}]])}if(event.type==='error')screen('Could not load the city','Check your connection and try again.',[['Retry',()=>location.reload()]])}};
document.getElementById('c').tabIndex=0;document.addEventListener('keydown',e=>{if(e.key==='Escape'&&window.CIH?.mode==='play'&&!window.CIH.session?.over&&!window.CIH.session?.awaitingRevive){e.preventDefault();if(overlay.hidden)pause();else{window.CIH.cmd({cmd:'resume'});hide()}}});document.addEventListener('visibilitychange',()=>{if(window.CIH?.cmd)window.CIH.cmd({cmd:document.hidden?'hidden':'visible'})});screen('Loading city…','Getting your game ready.');})();