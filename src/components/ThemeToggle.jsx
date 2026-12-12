import { useSyncExternalStore } from 'react'

function subscribe(changed){window.addEventListener('smartxapp:theme-change',changed);return()=>window.removeEventListener('smartxapp:theme-change',changed)}
const currentTheme=()=>document.documentElement.dataset.theme==='dark'?'dark':'light'

export default function ThemeToggle(){
 const theme=useSyncExternalStore(subscribe,currentTheme,()=> 'light')
 function change(){
  const next=theme==='light'?'dark':'light'
  document.documentElement.dataset.theme=next
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',next==='light'?'#ffffff':'#101018')
  try{localStorage.setItem('smartxapp:theme',next)}catch{ /* Theme switching also works with storage disabled. */ }
  window.dispatchEvent(new Event('smartxapp:theme-change'))
 }
 return <button className="theme-toggle" onClick={change} aria-label={'Switch to '+(theme==='light'?'dark':'light')+' theme'} title={'Switch to '+(theme==='light'?'dark':'light')+' theme'}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">{theme==='light'?<path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></>}</svg><span>{theme==='light'?'Dark':'Light'}</span></button>
}
