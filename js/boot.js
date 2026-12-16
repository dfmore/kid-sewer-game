/* boot.js: opens job 1, then runs the self-test when the address ends in #test. Loads last. */
go(1);
if(TEST){try{E.textContent=selftest()}catch(e){E.textContent='FAIL: '+e.message+' at '+(String(e.stack).match(/[\w-]+\.js:\d+/g)||[]).slice(0,2).join(' < ')}E.style.display='block'}
