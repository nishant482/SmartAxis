// Light is the default, independent of the device's colour preference.
(()=>{let theme='light';try{if(localStorage.getItem('smartxapp:theme')==='dark')theme='dark'}catch{}document.documentElement.dataset.theme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='light'?'#ffffff':'#101018')})();
