/* boot.js: marks the page js (which shows the controls), opens job 1, then runs the self-test when the address ends in #test. Loads last. */
/* the page turns from the scripts-off picture story into the game only now, when every script has loaded: a slow or failed load shows the pictures, not dead controls */
/* one function from each script file: if any file failed to load, the page stays the picture story */
if([typeof sfx,typeof go,typeof kick,typeof btap,typeof nload,typeof nwFlush,typeof fhead,typeof selftest].join()=='function,function,function,function,function,function,function,function'){
  document.documentElement.className='js';
  go(1)
}
if(TEST){try{E.textContent=selftest()}catch(e){E.textContent='FAIL: '+e.message+' at '+(String(e.stack).match(/[\w-]+\.js:\d+/g)||[]).slice(0,2).join(' < ')}E.style.display='block'}
