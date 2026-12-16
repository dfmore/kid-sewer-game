/* selftest.js: selftest(), run by boot.js when the address ends in #test. Plays every job through the real handlers.
   Left in the old dense style on purpose: it is test code and was not reformatted. */
function selftest(){function ck(c,m){if(!c)throw new Error(m)}var i,lv,o,tb,u,r0,f0,b1=$('br').innerHTML+$('bc').innerHTML,shown=function(e){return getComputedStyle($(e)).display!='none'};
 /* added in the refactor: every wait the page asks for is noted in LW (but the redraw of job 1, which waits for the clock), and the banner for scripts off must hide */
 var LW={},lw0=later;later=function(f,ms){if(f!==draw)LW[ms]=(LW[ms]||0)+1;lw0(f,ms)};ck($('nj').hidden&&!shown('nj'),'the banner for scripts off hides when scripts run');
 /* the phone rules, measured on this device: no sideways scroll, tap targets 44 px, drawing text 11 px */
 function rules(){var w=document.documentElement,b=document.querySelectorAll('button,summary,input,.tz'),t=document.querySelectorAll('svg text'),i,r,v;
  ck(w.scrollWidth<=w.clientWidth,'sideways scroll in job '+JOB);
  for(i=0;i<b.length;i++){r=b[i].getBoundingClientRect();if(r.width&&r.height)ck(r.width>=43.5&&r.height>=43.5,'job '+JOB+': tap target '+(b[i].id||b[i].textContent||b[i].getAttribute('class'))+' is '+Math.round(r.width)+' by '+Math.round(r.height))}
  if(innerWidth<=560)for(i=0;i<t.length;i++){r=t[i].getBoundingClientRect();v=t[i].ownerSVGElement;if(r.width)ck(parseFloat(getComputedStyle(t[i]).fontSize)*v.getBoundingClientRect().width/v.viewBox.baseVal.width>=10.95,'job '+JOB+': small text "'+t[i].textContent+'"')}}
 /* play job 1 for n tenths of a game second, the way the loop does */
 function run(n){for(var j=0;j<n;j++)play(.1);draw()}
 ck($('nw').innerHTML===BK[0]&&$('nws').innerHTML===BK[2]&&$('nt').innerHTML===BK[1],'the saved drawings are out of date: run node tools/bake.js');
 ck(JOB==1&&!stars()&&!AC&&!RUN&&$('sc').classList.contains('idle')&&!busy(),'starts fresh: no stars, no sound in test mode, the picture rests');
 for(lv=1;lv<=10;lv++)[false,true].forEach(function(x2){reset();S.x2=x2;$('r').value=lv;storm();var md=0;for(i=0;i<1500;i++){tick(.1);md=Math.max(md,S.dirt)}ck(S.dirt===0,'brown patch should clear');ck((md>0)===(lv>=9&&!x2),'fish sad only when dirty water pours in, rain '+lv);
  ck(S.st===0&&S.L===0,'tank should empty at rain '+lv);ck(S.spills===(lv>=9&&!x2?1:0),'spills wrong at rain '+lv+(x2?' with extra tank':''))});
 ck(cap()==200,'two tanks hold double');reset();S.x2=false;ck(cap()==100,'one tank holds 100');$('r').value=6;$('r').oninput();ck($('rv').textContent=='6','slider label');
 /* a first storm at rain 10: the spill wins star 1 and star 2 together, the spill lesson stays, the river must clear before the next storm */
 GOT=[];TRY=[];XE='';reset();S.x2=false;$('r').value=10;go(1);$('go').onclick();run(200);
 ck(S.spilling&&GOT[0]&&GOT[1]&&!GOT[2]&&$('tot').textContent=='★ 2/15'&&$('fo1').textContent=='★ '+GO[1][2],'a spill in the first storm wins star 1 and star 2 at once, and the spill lesson shows');
 run(60);ck(!S.st&&GOT[0]&&GOT[1]&&!TRY[0]&&!TRY[1]&&$('tot').textContent=='★ 2/15'&&$('fo1').textContent=='★ '+GO[1][2]&&!shown('ms')&&$('say').textContent==GO[2][1],'the end of that storm counts no miss and keeps the spill lesson; the bar shows goal 3');
 run(300);ck(S.L===0&&S.dirt>0&&$('go').disabled&&$('go').textContent=='River clearing...','the button waits while the river is brown');
 $('go').onclick();ck(!S.st&&$('go').disabled,'a tap on the waiting button starts no storm');
 run(400);ck(S.dirt===0&&!$('go').disabled&&$('go').textContent=='Make it rain','the button is back when the river is clear and the tank is empty');
 GOT=[];TRY=[];XE='';reset();S.x2=false;$('r').value=6;go(1);
 /* job 1 like a player: star 1 */
 go(1);ck(!$('j1').hidden&&$('j2').hidden&&$('j3').hidden&&$('j5').hidden&&$('j6').hidden&&$('bk').hidden&&!$('in').hidden&&!$('nav').hidden,'job 1 shows alone');
 ck($('say').textContent==GO[0][1]&&$('go').classList.contains('pu')&&$('tot').textContent=='★ 0/15'&&$('st1').textContent=='☆☆☆'&&$('nxb').hidden,'bar: goal 1, pulse on Make it rain');
 ck($('xr').hidden&&$('xt').hidden&&$('pw').hidden&&$('fo1').hidden&&$('ms').textContent.indexOf('Pick how hard')==0&&getComputedStyle($('t2')).pointerEvents=='none','dig button and pump switch wait for their stars, the undug tank takes no taps');
 $('go').onclick();ck($('go').disabled&&$('go').textContent=='It is raining...'&&RUN&&!$('sc').classList.contains('idle'),'button while it rains, the loop runs');
 $('r').value=10;$('r').oninput();ck($('rv').textContent=='10'&&S.rr==6&&!$('r').disabled,'the rain of a storm is fixed when it starts');
 run(260);ck(!S.st&&!S.spills&&$('go').disabled&&$('go').textContent=='Emptying the tank...','button while the tank empties');
 ck(GOT[0]&&!GOT[1]&&!GOT[2]&&$('tot').textContent=='★ 1/15'&&$('st1').textContent=='★☆☆','a storm at rain 6 wins star 1 only');
 ck(!$('fo1').hidden&&$('fo1').textContent=='★ '+GO[0][2]&&!shown('ms'),'the lesson shows in place of the talk line');
 run(200);ck(S.L===0&&!$('go').disabled&&$('go').textContent=='Make it rain','button after the tank is empty');
 ck($('say').textContent==GO[1][1]&&$('go').classList.contains('pu')&&$('ce').style.display=='','bar: goal 2. Slider at 10: pulse on Make it rain, angry cloud');
 $('r').value=6;$('r').oninput();ck($('rl').classList.contains('pu')&&!$('go').classList.contains('pu')&&$('ce').style.display=='none','under rain 9 the pulse is on the slider label');
 /* two storms that miss goal 2 bring the hint */
 $('go').onclick();ck($('fo1').hidden&&shown('ms')&&$('ms').textContent==msg(),'a new storm puts the lesson away: the live sentence is back');
 run(600);ck(TRY[1]==1&&$('say').textContent==GO[1][1]&&!GOT[1],'one miss: no hint yet');
 $('go').onclick();run(600);ck(TRY[1]==2&&$('say').textContent=='Hint: '+GO[1][3],'two misses: the hint shows');
 /* star 2 */
 $('r').value=10;$('r').oninput();ck($('go').classList.contains('pu')&&$('xt').hidden,'rain 10: pulse on Make it rain');
 $('go').onclick();run(200);ck(S.st>0&&S.spilling&&GOT[1]&&!GOT[2]&&$('tot').textContent=='★ 2/15'&&$('st1').textContent=='★★☆','rain 10 wins star 2 when the spill starts');
 ck(!$('fo1').hidden&&$('fo1').textContent=='★ '+GO[1][2]&&!shown('ms'),'the spill lesson shows');
 ck(!$('xr').hidden&&!$('xt').hidden&&$('xt').disabled&&$('xn').textContent=='Wait for the tank to empty.','the dig button shows after star 2, and waits');
 ck($('say').textContent==GO[2][1]&&$('xt').classList.contains('pu'),'bar: goal 3, pulse on the dig button');
 run(1300);ck(!S.st&&S.L===0&&S.dirt===0&&S.spills==1&&!TRY[2],'the storm that won star 2 is no miss');
 ck(!$('xt').disabled&&$('xn').textContent==''&&$('ms').textContent=='All clean again. The fish are happy.','dig button free when the tank is empty');
 /* star 3 */
 $('xt').onclick();ck(S.x2&&cap()==200&&$('t2').getAttribute('opacity')=='1'&&getComputedStyle($('t2')).pointerEvents!='none'&&$('xt').textContent=='Fill the extra tank back in'&&$('go').classList.contains('pu'),'extra tank placed, pulse on Make it rain');
 $('r').value=8;$('r').oninput();ck($('rl').classList.contains('pu')&&$('ce').style.display=='none','goal 3 with the tank dug: under rain 9 the pulse is on the slider label');
 $('go').onclick();run(1300);ck(!S.st&&S.L===0&&S.spills==1&&!GOT[2]&&TRY[2]==1&&$('say').textContent==GO[2][1],'a storm under rain 9 with the extra tank wins no star 3: one miss');
 $('go').onclick();run(1300);ck(!GOT[2]&&TRY[2]==2&&$('say').textContent=='Hint: '+GO[1][3],'goal 3 with the tank dug, two misses: the bar shows the hint of goal 2, not the one that says to dig');
 $('r').value=10;$('r').oninput();ck($('go').classList.contains('pu'),'rain 10 again: pulse on Make it rain');
 $('go').onclick();run(260);ck(GOT[2]&&S.spills==1&&$('tot').textContent=='★ 3/15'&&$('st1').textContent=='★★★'&&$('fo1').textContent=='★ '+GO[2][2],'extra tank and rain 10 win star 3');
 ck($('say').hidden&&!$('nxb').hidden&&$('nxb').textContent=='All stars here! Next job →'&&$('nxb').classList.contains('pu'),'all stars of job 1: the Next button pulses in the bar');
 ck(!$('pw').hidden&&$('pw').offsetHeight>=44,'the pump switch shows after star 3, big enough');
 /* tap a part: its words go in the talk line, over the lesson, then the lesson is back */
 tb=$('tp').querySelectorAll('button');ck(tb.length>=8,'tap buttons');for(i=0;i<tb.length;i++)if(tb[i].textContent=='Tank')tb[i].onclick();
 ck($('ms').textContent.indexOf('Tank.')==0&&shown('ms')&&!shown('fo1')&&Math.abs(XU-Date.now()-2000-100*XE.length)<300,'a tapped part explains itself in the talk line, for 2 seconds plus 1 second for each 10 letters');
 $('sc').onclick({target:$('fbd')});ck($('ms').textContent.indexOf('Blub! A fish')==0,'the fish says Blub');
 XU=0;draw();ck(shown('fo1')&&!shown('ms')&&$('ms').textContent==msg(),'when the time is up the lesson is back');
 Array.prototype.forEach.call(document.querySelectorAll('#sc [data-e]'),function(n){ck(n.getAttribute('data-e').length<=115,'explanation over 115 letters: '+n.getAttribute('data-e'))});
 $('we').open=true;rules();$('we').open=false;
 /* paging */
 $('nxb').onclick();ck(JOB==2&&!$('j2').hidden&&$('j1').hidden&&$('in').hidden&&!$('bk').hidden&&$('say').textContent==GO[3][1][0]&&$('st2').textContent=='☆☆☆'&&$('nx').textContent=='Next job →','the Next button in the bar opens job 2');rules();
 $('bk').onclick();ck(JOB==1&&!$('j1').hidden&&$('j2').hidden&&S.L>0&&$('go').disabled,'Back opens job 1 again, the tank as it was');
 run(600);$('xt').onclick();ck(!S.x2&&$('t2').getAttribute('opacity')=='0'&&$('xt').textContent=='Dig an extra tank','extra tank removed');
 /* the pump switch */
 reset();ck(S.pump===true,'pump on by default');$('r').value=5;$('r').oninput();$('go').onclick();run(50);ck($('bl').getAttribute('class')=='on'&&$('fd').style.opacity=='1'&&$('od').style.opacity=='1'&&$('wk').classList.contains('on'),'pump running: bolt, outlet and works arms on');
 $('pw').onclick();ck(!S.pump&&$('bl').getAttribute('class')==''&&$('fd').style.opacity=='0'&&$('ms').textContent.indexOf('Pump off!')==0&&$('pw').offsetHeight>=44&&!$('wk').classList.contains('on'),'pump off: bolt dark, outlet dry, works arms still, status, big switch');
 var md2=0;for(i=0;i<1500;i++){play(.1);md2=Math.max(md2,S.dirt)}draw();ck(S.spills===1&&md2>0&&S.dirt===0&&S.ext===0&&S.L>0,'pump off at rain 5: spills, river clears, tank stays full');
 ck(!$('go').disabled&&$('go').textContent=='Make it rain'&&!busy(),'pump off: Make it rain is free when it is not raining, and nothing moves');
 $('pw').onclick();run(600);ck(S.pump&&S.L===0,'pump back on drains the tank');
 reset();$('r').value=5;S.pump=true;storm();for(i=0;i<1500;i++)tick(.1);ck(S.spills===0,'rain 5 with pump on never spills');
 reset();S.st=5;S.rr=3;S.L=20;tick(.1);ck(msg()=='Gentle rain. The pump keeps up and the tank is emptying.','gentle rain with water in the tank');
 reset();S.st=5;S.rr=3;tick(.1);ck(msg().indexOf('the tank stays empty')>0,'gentle rain with an empty tank');reset();draw();
 $('r').value=6;$('r').oninput();$('go').onclick();run(50);go(2);go(1);ck(S.st>0&&$('go').disabled,'a storm waits while the child is away');run(600);
 /* job 2, the facts. Every level is one tree that drains to the works: each node but the works has exactly one way down, to a dot right next to it, and no two nodes share a place */
 BL.forEach(function(L,l){var dn=[],at={},w=-1,m='build level '+(l+1)+': ';
  L.n.forEach(function(n,i){ck(!at[n[0]+','+n[1]]&&'htw'.indexOf(n[2])>=0,m+'two nodes in one place, or a kind that is not h, t or w');at[n[0]+','+n[1]]=1;if(n[2]=='w'){ck(w<0,m+'two works');w=i}});
  L.l.forEach(function(k){ck(dn[k[0]]==null&&k[0]!=w,m+'node '+k[0]+' has two ways down');dn[k[0]]=k[1];ck(Math.abs(L.n[k[0]][0]-L.n[k[1]][0])+Math.abs(L.n[k[0]][1]-L.n[k[1]][1])==1,m+'a pipe does not join two dots right next to each other')});
  ck(w>=0&&L.l.length==L.n.length-1,m+'one pipe for each node but the works');
  L.n.forEach(function(n,i){for(var j=i,g=0;j!=w&&g++<20;)j=dn[j];ck(j===w,m+'node '+i+' does not drain to the works')})});
 /* the dot rule, every game. From every state a child can reach by tapping pairs (the two ends of a pipe not copied yet, either end first) and by tapping along a chain
    (the next dot along such a pipe from the lit dot), each such step copies its pipe and never buzzes, so every game ends with every pipe copied. games(l) counts the states of level l */
 function games(l){var L=BL[l],N=L.l.length,seen={},todo=[],n=0,fin=0,s,k,a,e;bi=l;
  function put(){var s='',k;for(k=0;k<N;k++)s+=BD[k]?1:0;if(s.indexOf('0')<0)fin=1;s+='/'+bsel+'/'+bfr;if(!seen[s]){seen[s]=1;todo.push(s)}}
  function get(s){var p=s.split('/'),k;BD={};for(k=0;k<N;k++)if(p[0].charAt(k)=='1')BD[k]=1;bsel=+p[1];bfr=+p[2]}
  BD={};(L.pre||[]).forEach(function(k){BD[k]=1});bsel=-1;bfr=0;put();
  while(todo.length){s=todo.pop();n++;for(k=0;k<N;k++)for(a=0;a<3;a++){get(s);if(BD[k])continue;e=L.l[k];
   if(a<2)ck(btap(e[a])!='buzz'&&btap(e[1-a])!='buzz'&&BD[k]&&bsel==e[1-a],'build level '+(l+1)+': a pair of dots with a pipe between them did not copy that pipe, or it buzzed');
   else{if(e[0]!=bsel&&e[1]!=bsel)continue;ck(btap(e[0]==bsel?e[1]:e[0])=='link'&&BD[k]&&!bfr,'build level '+(l+1)+': the next dot along a chain did not copy its pipe')}
   put()}}
  ck(fin,'build level '+(l+1)+': no game ends with every pipe copied');return n}
 ck(games(0)==53&&games(1)==297&&games(2)==9,'the dot rule: pairs and chains finish each level with no buzz, from each of the 53, 297 and 9 states a child can reach');
 /* the rule itself, on Puddlewick: a dot picked on purpose and then a next-door dot with no pipe is a wrong pair. A far dot is not, and nor is a next-door dot after a pipe was made */
 bi=1;BD={};bsel=-1;bfr=0;ck(btap(1)=='sel'&&bsel==1&&bfr==1&&btap(1)=='sel'&&btap(5)=='buzz'&&bsel==5&&bfr==1&&!bn(),'a picked dot and then a next-door dot with no pipe is a wrong pair; the light moves to the second dot');
 ck(btap(0)=='move'&&btap(4)=='move'&&bsel==4&&bfr==1&&!bn(),'two dots far apart are no wrong pair: the light just moves');
 ck(btap(3)=='link'&&BD[3]&&bn()==1&&bsel==3&&bfr===0&&btap(3)=='sel'&&bfr===0&&btap(4)=='move'&&bn()==1&&bfr===0,'the two ends of a pipe copy it, from either end; the same two again change nothing');
 ck(btap(0)=='move'&&btap(1)=='link'&&btap(5)=='move'&&bfr==1&&btap(1)=='buzz'&&bn()==2,'right after a pipe a next-door dot with no pipe is no wrong pair (a new pair may start there); picked on purpose, it is one');
 for(i=0;i<5;i++)for(lv=0;lv<5;lv++){bi=0;BD={};bsel=-1;bfr=0;btap(i);ck(btap(lv)!='buzz','Drip Road is one row with a pipe between every two neighbours, so no pair of its dots can buzz')}
 /* the test of level 3, every copy. For each of the 512 sets of links, the houses that bcnt counts (it follows each house down to the tank) are the houses that a flood from the tank reaches against the flow */
 function flood(m){var L=BL[2],s={6:1},q=[6],n=0,a;while(q.length){a=q.pop();L.l.forEach(function(k,j){var b=k[0]==a?k[1]:k[1]==a?k[0]:-1;if(m[j]&&b>=0&&!s[b]&&L.n[b][2]!='w'){s[b]=1;q.push(b)}})}
  L.n.forEach(function(x,i){if(x[2]=='h'&&s[i])n++});return n}
 bi=2;for(i=0;i<512;i++){o={};for(lv=0;lv<9;lv++)if(i>>lv&1)o[lv]=1;ck(bcnt(o)==flood(o),'level 3 with links '+Object.keys(o)+': bcnt and the flood from the tank count different houses')}
 o={};BL[2].pre.forEach(function(k){o[k]=1});ck(BL[2].n[6][2]=='t'&&bcnt(0)==8&&flood({0:1,1:1,2:1,3:1,4:1,5:1,6:1,7:1,8:1})==8&&bcnt(o)==4,'level 3: the real town sends the water of 8 houses to the tank, the rushed copy only 4');
 o[1]=1;ck(bcnt(o)==6,'level 3 with the pipe from dot 1 to dot 2: 6 houses');o[8]=1;ck(bcnt(o)==8,'level 3 with both missing pipes: 8 houses');delete o[1];ck(bcnt(o)==6&&BL[2].pre.join()=='0,2,3,4,5,6,7','level 3 with only the pipe from dot 9 to dot 5: 6 houses');
 /* job 2 like a player. lid taps a shut lid and dot a dot of the copy, cnt counts what a selector finds, mid is the middle of a drawn thing across the screen, MV finds what moves.
    The sounds are written down in bso. later() is held back in hq, so that what shows only for a while (the red line of a wrong pair, the running water) can be seen */
 function lid(i){$('br').onclick({target:document.querySelector('#br .tz[data-l="'+i+'"]')})}
 function dot(i){$('bc').onclick({target:document.querySelector('#bc .tz[data-i="'+i+'"]')})}
 function cnt(s){return document.querySelectorAll(s).length}
 function mid(e){var r=$(e).getBoundingClientRect();return r.left+r.width/2}
 /* geo measures a finished level on the screen: every line of the copy runs between its own two dots, the pipe of the street lies straight above it, a house stands beside every house manhole, the pump has its round sign.
   The size and the distance of a house are worked out in drawing units (screen pixels over the width of the picture on the screen over its viewBox), so they hold at any screen width */
 function geo(){var R=$('br').getBoundingClientRect(),C=$('bc').getBoundingClientRect(),L=BL[bi],M='level '+(bi+1)+': ';
  L.l.forEach(function(l,k){var a=$('bd'+l[0]).getBoundingClientRect(),b=$('bd'+l[1]).getBoundingClientRect(),c=$('bj'+k).getBoundingClientRect(),d=$('bp'+k).getBoundingClientRect();
   ck(Math.abs(c.left+c.right-(a.left+a.right+b.left+b.right)/2)<2&&Math.abs(c.top+c.bottom-(a.top+a.bottom+b.top+b.bottom)/2)<2&&Math.abs(c.width-Math.abs(a.left-b.left))<9&&Math.abs(c.height-Math.abs(a.top-b.top))<9,M+'the line of pipe '+k+' must run from dot '+l[0]+' to dot '+l[1]);
   ck(Math.abs(d.left-R.left-c.left+C.left)<5&&Math.abs(d.right-R.left-c.right+C.left)<5&&Math.abs(d.top-R.top-c.top+C.top)<5&&Math.abs(d.bottom-R.top-c.bottom+C.top)<5,M+'pipe '+k+' of the street must lie straight above its line in the copy');
   if(l[2])ck([].some.call(document.querySelectorAll('#br circle:not(.tz)'),function(e){var r=e.getBoundingClientRect();return r.width>=12&&Math.abs(r.left+r.right-d.left-d.right)<3&&Math.abs(r.top+r.bottom-d.top-d.bottom)<3}),M+'the pump must have its round sign in the middle of its pipe')});
  L.n.forEach(function(n,i){if(n[2]!='h')return;var a=$('bd'+i).getBoundingClientRect(),x=a.left+a.width/2,y=a.top+a.height/2-C.top+R.top,u=R.width/$('br').viewBox.baseVal.width;
   ck([].some.call(document.querySelectorAll('#br rect'),function(e){var r=e.getBoundingClientRect(),d=Math.sqrt(Math.pow(r.left+r.width/2-x,2)+Math.pow(r.top+r.height/2-y,2));return r.width/u<36&&d/u>9&&d/u<36}),M+'a house must stand beside manhole '+i)})}
 var b0=stars(),bso=[],bsv={},ol=later,hq=[],MV='#br [class]:not(.tz),#bc [class]:not(.tz)',says=function(){return $('bms').textContent},fil=function(e){return $(e).getAttribute('fill')},cls=function(e){return $(e).getAttribute('class')};
 ['tick','bad','dry'].forEach(function(k){bsv[k]=SFX[k];SFX[k]=function(){bso.push(k)}});later=function(f,ms){LW[ms]=(LW[ms]||0)+1;hq.push(f)};
 go(2);ck(JOB==2&&bi===0&&$('bcap').textContent=='The real street: Drip Road'&&$('say').textContent==GO[3][1][0]&&says()=='Lids open: 0 of 4.'&&$('btest').hidden&&$('fo2').hidden&&!document.querySelector('.pu')&&!STEP,'job 2 opens level 1: Drip Road, goal 4, nothing pulses');
 ck(cnt('#br .tz[data-l]')==4&&!cnt('#br [id^=bp]')&&cnt('#bc .tz')==1&&cnt('#bc [id^=bd]')==1&&$('bd4')&&!cnt('#bc [id^=bj]')&&$('br').getAttribute('viewBox')=='0 0 310 66'&&$('bc').getAttribute('viewBox')=='0 0 310 66'&&!bn()&&bsel<0&&!cnt(MV)&&$('br').innerHTML+$('bc').innerHTML==b1,'level 1: four shut lids and no pipe in the street, only the works dot in the copy');rules();
 i=mid('bo2');lv=$('br').getBoundingClientRect();o=$('bc').getBoundingClientRect();ck(lv.left==o.left&&lv.width==o.width&&lv.height==o.height&&o.top>lv.bottom,'the copy sits under the street, as wide and as high');
 lid(1);dot(1);ck(BO[1]&&bsel==1&&STEP==1,'a lid is open and its dot is lit');go(3);go(2);bso.length=0;ck(!BO[1]&&bsel<0&&!STEP&&says()=='Lids open: 0 of 4.'&&!hq.length&&$('br').innerHTML+$('bc').innerHTML==b1,'a level left half done starts again: every lid shut, nothing lit');
 lid(2);ck(BO[2]&&STEP==1&&says()=='Clank! Under each lid is a manhole: a way down to the pipes.'&&$('bp2')&&cnt('#br [id^=bp]')==1&&$('bd2')&&cnt('#br .tz[data-l]')==3&&!cnt('#br .tz[data-l="2"]')&&cnt('#bc .tz')==2&&$('say').textContent==GO[3][1][0],'the first lid opens with a note: its pipe shows in the street, its dot in the copy');
 ck(cls('bo2')=='bs'&&cls('bp2')=='bg'&&cls('bd2')=='bp'&&cnt(MV)==3,'what is new moves once: the lid slides aside, the pipe grows, the dot pops up');
 lid(0);ck(says()=='Lids open: 2 of 4.'&&STEP==2&&!cls('bo2')&&!cls('bp2')&&!cls('bd2')&&cls('bo0')=='bs'&&cnt(MV)==3&&cnt('#bc .tz')==3&&!PH,'the second lid: the count, the next note up, and only what is new moves');
 /* the open lid lies 13 drawing units beside its hole: 8 to 20 units, whatever the screen width */
 u=$('br').getBoundingClientRect().width/$('br').viewBox.baseVal.width;ck(Math.abs(mid('bd2')-i)<.6&&(mid('bo2')-i)/u>8&&(mid('bo2')-i)/u<20,'the dot is straight under its manhole, and the open lid lies right beside the hole');
 dot(0);ck(bsel===0&&$('bsr')&&$('bsr').getAttribute('cx')==$('bd0').getAttribute('cx')&&$('bsr').getAttribute('stroke')=='#ff9f1c'&&bso.join()=='tick'&&says()=='Lids open: 2 of 4.'&&STEP==2&&!cnt(MV),'a tapped dot is lit: an orange ring, a tick');
 dot(2);ck(bsel==2&&$('bsr').getAttribute('cx')==$('bd2').getAttribute('cx')&&!bn()&&!TRY[3]&&bso.join()=='tick,tick'&&!hq.length&&!$('bzl'),'a dot two away: the light moves, no pipe, no buzz');
 lid(3);dot(3);ck(says()=='Pipes copied: 1 of 4.'&&BD[2]&&bn()==1&&$('bj2')&&cls('bj2')=='bg'&&STEP==4&&bsel==3&&$('say').textContent==GO[3][1][0],'dots can be joined before every lid is open; the bar still asks for the lids');
 lid(1);ck(says()=='Lids open: 4 of 4. Every manhole is now a dot in the copy.'&&PH==1&&$('say').textContent==GO[3][1][1]&&!cnt('#br .tz')&&cnt('#br [id^=bp]')==4&&cnt('#bc .tz')==5&&STEP==5&&!cls('bj2'),'the last lid: the bar says to join the dots');rules();
 dot(0);dot(1);ck(says()=='Pipes copied: 2 of 4.'&&$('bj0').getAttribute('d')=='M35 34L95 34'&&cls('bj0')=='bg'&&STEP==6&&bsel==1&&$('bsr').getAttribute('cx')=='95'&&$('fo2').hidden,'two dots with a pipe between them: the line grows from the first to the second with the next note up, and the second stays lit');
 dot(2);ck(says()=='Pipes copied: 3 of 4.'&&STEP==7&&bsel==2&&!cls('bj0')&&cls('bj1')=='bg','along a chain: one more tap, one more pipe');
 dot(3);ck(bn()==3&&bsel==3&&STEP==7&&says()=='Pipes copied: 3 of 4.'&&!cnt(MV),'along a pipe that is copied already the light just moves');
 dot(4);ck(bn()==4&&says()=='The copy matches!'&&$('bms').firstChild.className=='ok'&&STEP==8&&GOT[3]&&stars()==b0+1&&$('st2').textContent=='★☆☆'&&WAIT&&$('nxb').textContent=='You won a star! Next →'&&$('nxb').classList.contains('pu')&&$('fo2').textContent=='★ '+GO[3][2]&&!$('fo2').hidden&&!TRY[3],'every pipe copied: the copy matches, star 4');
 ck(bsel<0&&!$('bsr')&&BW&&hq.length==1&&cnt('#br .bf')==4&&cnt('#bc .bf')==4,'nothing stays lit, and the water runs in both pictures');
 hq.pop()();ck(!BW&&!cnt('#br .bf,#bc .bf')&&!cnt(MV),'after 4 seconds the water stops and the pictures rest');geo();
 dot(0);dot(1);ck(bsel<0&&!$('bsr')&&bso.join()=='tick,tick,tick,tick'&&says()=='The copy matches!'&&!hq.length&&STEP==8,'a finished copy takes no more taps');
 /* level 2 by pairs, with two wrong pairs on purpose. The red line of the second one stays for its own half second */
 $('nxb').onclick();ck(bi==1&&!WAIT&&$('fo2').hidden&&!STEP&&$('bcap').textContent=='The real town: Puddlewick'&&$('say').textContent==GO[4][1]&&says()=='Pipes copied: 0 of 6.'&&$('btest').hidden&&!bn()&&!document.querySelector('.pu'),'Next loads level 2: Puddlewick, goal 5');
 ck(!cnt('#br .tz')&&cnt('#br [id^=bp]')==6&&cnt('#bc .tz')==7&&cnt('#bc [id^=bd]')==7&&!cnt('#bc [id^=bj]')&&$('br').getAttribute('viewBox')=='0 0 310 116'&&$('br').textContent=='pumptankworks'&&$('bc').textContent=='tankworks','level 2: no lids, six pipes with a pump, a tank and the works in the town; seven dots and no line in the copy');rules();
 dot(1);dot(5);ck(!bn()&&bsel==5&&$('bzl')&&$('bzl').getAttribute('d')=='M95 34L95 84'&&$('bzl').getAttribute('stroke')=='#ff5a5f'&&$('bzl').getAttribute('stroke-dasharray')=='5 5'&&bso.slice(4).join()=='tick,bad'&&says()=='No pipe between those two. Look at the real town.'&&$('bms').firstChild.className=='no'&&TRY[4]==1&&hq.length==1&&$('say').textContent==GO[4][1]&&!STEP,'a wrong pair: a red dashed line, the buzz, the words and a miss');
 dot(1);ck($('bzl').getAttribute('d')=='M95 84L95 34'&&TRY[4]==2&&$('say').textContent=='Hint: '+GO[4][3]&&!bn()&&hq.length==2,'a second wrong pair brings the hint');
 hq.shift()();ck($('bzl'),'the red line of the second wrong pair stays for its own half second');hq.pop()();ck(!$('bzl')&&bsel==1&&$('bsr')&&says()=='No pipe between those two. Look at the real town.','then the red line is gone, and the last dot stays lit');
 dot(0);ck(says()=='Pipes copied: 1 of 6.'&&BD[0]&&STEP==1&&bsel===0,'the lit dot and a dot with a pipe to it: the pipe is copied');dot(1);ck(bn()==1&&STEP==1&&bsel==1,'the same two again: nothing new');
 dot(3);dot(4);ck(says()=='Pipes copied: 2 of 6.'&&BD[3]&&$('bc').textContent=='pumptankworks','a pair: the pump is a line in the copy');
 dot(6);dot(5);ck(says()=='Pipes copied: 3 of 6.'&&BD[4]&&$('bj4').getAttribute('d')=='M155 84L95 84'&&cls('bj4')=='bg','a pair tapped against the flow: the line grows from the first dot to the second');
 dot(2);ck($('bj4').getAttribute('d')=='M95 84L155 84'&&!cls('bj4')&&bn()==3,'the next drawing has that line at rest');dot(6);dot(1);dot(2);ck(bn()==5&&STEP==5&&TRY[4]==2&&!hq.length,'pairs in any order, no buzz');
 dot(3);ck(bn()==6&&says()=='The copy matches!'&&STEP==6&&GOT[4]&&stars()==b0+2&&$('st2').textContent=='★★☆'&&$('fo2').textContent=='★ '+GO[4][2]&&$('nxb').textContent=='You won a star! Next →'&&cnt('#br .bf')==6&&cnt('#bc .bf')==6&&bsel<0,'level 2 by pairs: star 5, and the water runs');
 hq.pop()();ck($('br').innerHTML===BK[3]&&$('bc').innerHTML===BK[4]&&$('br').getAttribute('viewBox')==BK[5]&&$('bc').getAttribute('viewBox')==BK[6],'the saved pictures of job 2 are out of date (at rest the finished Puddlewick is the saved picture): run node tools/bake.js');
 ck(BK[7]==BL[1].c,'the caption in the HTML must name the saved picture: '+BL[1].c);geo();
 /* level 3: the copy made in a rush. Its tests say 4, then 6, then 8 houses */
 $('nxb').onclick();ck(bi==2&&$('bcap').textContent=='The real town'&&$('say').textContent==GO[5][1][0]&&says()=='Is the copy the same as the real town?'&&!$('btest').hidden&&$('btest').classList.contains('pu')&&bn()==7&&!$('bj1')&&!$('bj8')&&cnt('#br [id^=bp]')==9&&cnt('#bc .tz')==10&&$('br').getAttribute('viewBox')=='0 0 310 166'&&!BT,'Next loads level 3: a copy with 7 of its 9 pipes, and the Test button pulses');rules();
 /* two wrong pairs before the first test (two dots side by side with no pipe: the buzz) are two misses, but no dot is red yet, so the bar keeps its first words. The misses and the lit dot are put back after, for the checks that follow */
 for(o=0,i=0;i<BL[2].n.length&&!o;i++)for(lv=0;lv<BL[2].n.length&&!o;lv++)if(Math.abs(BL[2].n[i][0]-BL[2].n[lv][0])+Math.abs(BL[2].n[i][1]-BL[2].n[lv][1])==1&&!BL[2].l.some(function(l){return l[0]==i&&l[1]==lv||l[0]==lv&&l[1]==i}))o=[i,lv];
 dot(o[0]);dot(o[1]);dot(o[0]);while(hq.length)hq.shift()();ck(TRY[5]==2&&!BT&&bn()==7&&$('say').textContent==GO[5][1][0]&&$('btest').classList.contains('pu'),'level 3: two wrong pairs before the first test bring no hint about red dots');TRY[5]=0;bsel=-1;
 $('btest').onclick();ck(says()=='Real town: water from 8 houses reaches the tank. Copy: 4. Not the same!'&&$('bms').lastChild.className=='no'&&bso[bso.length-1]=='bad'&&TRY[5]==1&&PH==1&&$('say').textContent==GO[5][1][1]&&!document.querySelector('.pu')&&!GOT[5]&&!hq.length,'the first test: 4 houses, not the same, a miss; the bar says to add the missing pipes');
 ck([0,1,8,9].every(function(i){return fil('bd'+i)=='#e63946'})&&[2,3,4,5].every(function(i){return fil('bd'+i)=='#5fbf7a'})&&fil('bd6')=='#fff'&&cls('bd0')=='bp'&&cnt('#bc>path')==4,'the house dots that are cut off turn red with a white cross, the others green');rules();
 dot(1);ck(fil('bd0')=='#e63946'&&bsel==1&&!cls('bd0'),'the colours stay while a dot is picked');dot(2);ck(says()=='Pipes copied: 8 of 9.'&&$('bj1')&&fil('bd0')=='#5fbf7a'&&fil('bd1')=='#5fbf7a'&&fil('bd8')=='#e63946'&&fil('bd9')=='#e63946'&&cnt('#bc>path')==2&&!document.querySelector('.pu'),'after a test the colours follow the copy: a new pipe turns its house dots green at once');
 $('btest').onclick();ck(says()=='Real town: water from 8 houses reaches the tank. Copy: 6. Not the same!'&&TRY[5]==2&&$('say').textContent=='Hint: '+GO[5][3]&&fil('bd0')=='#5fbf7a'&&fil('bd1')=='#5fbf7a'&&fil('bd8')=='#e63946'&&fil('bd9')=='#e63946','the second test: 6 houses; two misses bring the hint');
 dot(9);dot(5);ck(says()=='Pipes copied: 9 of 9.'&&$('bj8')&&bsel<0&&$('btest').classList.contains('pu')&&!GOT[5],'every pipe copied: nothing stays lit and the Test button pulses again');
 $('btest').onclick();ck(says()=='Real town: 8 houses. Copy: 8. The same! Now my dad can trust his copy.'&&$('bms').querySelector('b').className=='ok'&&bso[bso.length-1]=='dry'&&GOT[5]&&stars()==b0+3&&$('st2').textContent=='★★★'&&$('fo2').textContent=='★ '+GO[5][2]&&$('nxb').textContent=='All stars here! Next job →'&&$('nxb').classList.contains('pu')&&TRY[5]==2,'the third test: 8 houses, the same, star 6');
 ck([0,1,2,3,4,5,8,9].every(function(i){return fil('bd'+i)=='#5fbf7a'})&&!cnt('#bc>path')&&cnt('#br .bf')==9&&cnt('#bc .bf')==9&&hq.length==1,'every house dot is green with no cross, and the water runs');
 $('btest').onclick();hq.shift()();ck(stars()==b0+3&&cnt('#br .bf')==9&&cnt('#bc .bf')==9&&hq.length==1,'a test again lets the water run again, for its own 4 seconds');
 hq.pop()();ck(!cnt('#br .bf,#bc .bf')&&!cnt(MV)&&fil('bd0')=='#5fbf7a','then the pictures rest');rules();geo();
 /* with every star won the job opens level 3 again, to play with. The other missing pipe first gives 6 as well */
 go(2);ck(bi==2&&bn()==7&&!BT&&says()=='Is the copy the same as the real town?'&&$('fo2').hidden&&$('nxb').classList.contains('pu')&&fil('bd0')=='#fff','with every star won job 2 opens the rushed copy again');
 dot(5);dot(9);$('btest').onclick();ck(says()=='Real town: water from 8 houses reaches the tank. Copy: 6. Not the same!'&&fil('bd0')=='#e63946'&&fil('bd1')=='#e63946'&&fil('bd8')=='#5fbf7a'&&stars()==b0+3&&TRY[5]==2&&!hq.length,'the pipe from dot 9 to dot 5 alone: 6 houses, and no miss is counted once the star is won');
 ['tick','bad','dry'].forEach(function(k){SFX[k]=bsv[k]});later=ol;
 /* jobs 3 and 4, the maths: every plan of a level is tried (each link from its start size up to big, each tank on or off where allowed).
    plans(l,s) gives for level l in storm s: the cheapest dry plan (best, plan), the cheapest with no tank (pipes), how many dry plans the coins can pay (dry), the least flood the coins can reach (least) */
 function plans(l,s){var L=LV[l],r={best:99,plan:'',pipes:99,dry:0,least:99},a,b,c,d,t,x,k,q;li=l;
  for(a=L.ps[0];a<3;a++)for(b=L.ps[1];b<3;b++)for(c=L.ps[2];c<3;c++)for(d=L.ps[3];d<3;d++)for(t=0;t<(L.tk?16:1);t++){PS=[a,b,c,d];TK=[t&1,t>>1&1,t>>2&1,t>>3&1];q=net(s,PS,L.q,TK);x=ntot(q);k=ncost();
   ck(x%1===0&&!q[0].fl,'level '+l+': every flood is a whole number of buckets, and manhole 1 stays dry');
   if(!x){if(k<r.best){r.best=k;r.plan=''}if(k==r.best)r.plan+=PS.join('')+'/'+TK.join('')+' ';if(k<=L.b)r.dry++;if(!t)r.pipes=Math.min(r.pipes,k)}
   if(k<=L.b)r.least=Math.min(r.least,x)}
  return r}
 /* fl(l,s,ps): the floods at the four manholes of level l in storm s, with pipe sizes ps (its start sizes when left out) and no tank */
 function fl(l,s,ps){return net(s,ps||LV[l].ps,LV[l].q).map(function(x){return x.fl}).join()}
 o=plans(1,1);ck(fl(1,1)=='0,2,0,0'&&o.best==2&&o.plan=='1122/0000 '&&o.dry==1&&LV[1].b==2,'Soggy Lane: manhole 2 floods by 2, and the one dry plan for 2 coins is pipe 2 to medium');
 o=plans(2,1);ck(fl(2,1)=='0,0,4,0'&&o.best==3&&o.plan=='1101/0010 '&&o.pipes==4&&o.dry==1&&LV[2].b==3,'Drip Road: manhole 3 floods by 4, a tank at manhole 3 costs 3, bigger pipes alone cost 4');
 o=plans(3,1);ck(fl(3,1)=='0,2,0,1'&&o.best==4&&o.plan=='1012/0100 '&&LV[3].b==5,'Plop Hill: manholes 2 and 4 flood by 2 and 1, the cheapest plan is the pump to big and a tank at manhole 2 for 4 coins');
 o=plans(4,1);ck(fl(4,1)=='0,1,2,1'&&o.best==5&&o.plan=='0112/0000 '&&LV[4].b==7,'Splash Street in a Heavy storm: floods of 1, 2 and 1, the cheapest plan is pipes 2 and 3 to medium and the pump to big for 5 coins');
 o=plans(4,2);var mf=o.least;ck(fl(4,2)=='0,8,4,6'&&o.best==14&&!o.dry&&mf==4,'Splash Street in a Monster storm: 18 buckets at the start, 14 coins to stop it, 4 buckets at best for 7 coins');
 ck(fl(0,1)=='0,0,4,0'&&fl(0,1,[1,1,1,1])=='0,0,0,3'&&fl(0,1,[1,1,1,2])=='0,0,0,0'&&fl(0,.5)=='0,0,0,0'&&fl(0,2,[2,2,2,2])=='0,0,4,6','job 3 street: Heavy floods manhole 3, a medium pipe 3 moves the flood to manhole 4, a big pipe 4 as well is dry, Light is dry, Monster floods manholes 3 and 4 by 4 and 6 with every pipe big');
 ck(NST.join()=='Light storm,0.5,Heavy storm,1,Monster storm,2'&&NSZ.join()=='small,6,medium,10,big,16','the three storms are half, one and two times the Heavy storm; the three sizes take 6, 10 and 16 buckets');
 for(i=0;i<81;i++){tb=[i%3,(i/3|0)%3,(i/9|0)%3,(i/27|0)%3];ck(fl(0,2,tb)!='0,0,0,0'&&fl(0,.5,tb)==(tb[3]?'0,0,0,0':'0,0,0,0.5')&&!net(2,tb,LV[0].q)[0].fl,'job 3 street with pipes '+tb+': Monster always floods, Light floods only where pipe 4 is small and by half a bucket, manhole 1 stays dry')}
 li=2;PS=[1,1,1,2];TK=[0,0,0,0];ck(ncost()==4,'two pipe sizes cost 4 coins');PS=[1,1,0,1];TK=[0,0,1,0];ck(ncost()==3,'a tank costs 3 coins');TK=[0,0,0,0];ck(ncost()===0,'undo is free');li=3;PS=[1,0,1,2];TK=[0,1,0,0];ck(ncost()==4,'a pump size costs 1 coin');
 /* the picture says what the numbers say: a bigger pipe is drawn thicker, and more water makes a taller house */
 function hh(e){return +$(e).getAttribute('height')}
 li=0;PS=[0,1,2,1];TK=[0,0,0,0];ndraw(null);ck(hh('np0')<hh('np1')&&hh('np1')<hh('np2')&&hh('np3')==hh('np1')&&hh('nh2')>hh('nh0')&&hh('nh1')==hh('nh0')&&hh('nh3')==hh('nh0'),'a bigger pipe is drawn thicker, and the house with the most water is the tallest');
 /* job 3 like a player. tap taps a pipe zone ('p') or a tank zone ('t') in the picture, gr counts the grey pipes, pud the puddles. snd lists the test sounds */
 function tap(a,i){$('nt').onclick({target:document.querySelector('#nt .tz[data-'+a+'="'+i+'"]')})}
 function gr(){return $('nt').innerHTML.split('#b8c0c8').length-1}
 function pud(){return $('nt').innerHTML.split('Floods!').length-1}
 var n0=stars(),snd=[],sv={},nr=function(){return $('nres').textContent.trim()},nc=function(){return $('nco').textContent.trim()},pu=function(e){return $(e).classList.contains('pu')};
 ['note','spill','dry'].forEach(function(k){sv[k]=SFX[k];SFX[k]=function(a){snd.push(k+(a==null?'':a))}});
 go(3);ck(!$('j3').hidden&&$('j1').hidden&&$('h3').textContent=='Job 3 of 5: Test a storm'&&$('st3').textContent=='☆☆☆'&&$('say').textContent==GO[6][1]&&pu('ntest'),'job 3 opens: goal 7, pulse on Test the storm');
 ck(li===0&&PS.join()=='1,1,0,1'&&NK==1&&$('nst1').getAttribute('aria-pressed')=='true'&&$('nst0').getAttribute('aria-pressed')=='false'&&!$('nst').hidden&&!$('nst0').hidden&&!$('nst2').hidden&&$('nco').hidden,'job 3: Drip Road at its start sizes, three storms with Heavy picked, no coins');
 ck(nr()=='This is Drip Road in the computer copy. Test a storm on it.'&&$('nlg').textContent=='Green: room. Yellow: nearly full. Red: flooding. Tap a pipe to change its size.','job 3: opening words and legend');
 ck($('nt').innerHTML===BK[1]&&$('nt').textContent.indexOf('Drip Road')==0&&gr()==4&&!pud()&&!NR&&document.querySelectorAll('#nt .tz[data-p]').length==4&&!document.querySelector('#nt .tz[data-t]'),'job 3 opens as the saved picture: untested, four grey pipes with a tap zone each, no tank');
 /* a test that is cut short. later() is held back here, so the test stops after its first pipe. Then the child leaves the job, or the level loads again */
 var lt=later,q=[];later=function(f,ms){LW[ms]=(LW[ms]||0)+1;q.push(f)};
 $('ntest').onclick();ck(NB==1&&q.length==1&&gr()==3&&$('np0').getAttribute('fill')=='#5fbf7a'&&$('ntest').disabled&&$('ntest').textContent=='Testing...'&&nr()=='Testing the Heavy storm...','while a test plays the first pipe has its colour, and the button waits');
 go(5);q.pop()();ck(!NB&&!NR&&!q.length&&!$('ntest').disabled&&!TRY[6]&&stars()==n0,'a test stops when the child leaves the job: no star and no miss');
 go(3);$('ntest').onclick();go(4);q.pop()();ck(li==1&&!NB&&NR&&pud()==1&&!q.length&&!TRY[6]&&!TRY[9]&&stars()==n0,'a test from before a level loads stops, and the new level keeps its own picture');
 later=lt;go(3);PS=[2,2,2,2];$('ntest').onclick();ck(GOT[7]&&!GOT[6]&&TRY[6]==1&&pu('nst2'),'goal 7 on show and a Heavy test with no flood: the Monster button pulses');GOT[7]=0;TRY[6]=0;go(3);snd=[];
 $('nst0').onclick();ck(NK===0&&$('nst0').getAttribute('aria-pressed')=='true'&&$('nst1').getAttribute('aria-pressed')=='false'&&pu('ntest'),'the Light storm is picked');
 $('ntest').onclick();ck(snd.join()=='note0,note2,note3,note5,dry'&&nr()=='No floods! Every pipe copes with this storm. This storm is no problem for these pipes.'&&$('nres').firstChild.className=='ok'&&stars()==n0&&TRY[6]==1&&!gr()&&!pud(),'a Light storm floods nothing at the start sizes: no star, and a miss for goal 7');
 ck(pu('nst1'),'goal 7 on show and a Light test with no flood: the Heavy button pulses');$('ntest').onclick();ck(TRY[6]==2&&$('say').textContent=='Hint: '+GO[6][3]&&pu('nst1'),'goal 7 on show: a second test with no flood brings the hint to try a bigger storm');TRY[6]=1;bar();
 $('nst1').onclick();ck(NK==1&&!NR&&gr()==4&&NF==-2&&pu('ntest'),'picking the Heavy storm clears the result');snd=[];
 $('ntest').onclick();ck(snd.join()=='note0,note2,note3,spill,note5'&&!NB&&!$('ntest').disabled&&$('ntest').textContent=='Test the storm','the test plays down the line: a note for each pipe and a spill sound at the flood');
 ck(nr()=='Manhole 3 floods! Find the red pipe and tap it to make it bigger. Then test again.'&&$('nres').firstChild.className=='no','job 3: the Heavy storm floods manhole 3');
 ck($('np2').getAttribute('fill')=='#e63946'&&$('np0').getAttribute('fill')=='#5fbf7a'&&$('np1').getAttribute('fill')=='#5fbf7a'&&$('np3').getAttribute('fill')=='#f0b000'&&pud()==1&&!gr(),'the pipe is red at the flood only, green with room, yellow when nearly full; one puddle');
 ck(GOT[6]&&!GOT[7]&&stars()==n0+1&&$('st3').textContent=='★☆☆'&&!$('fo3').hidden&&$('fo3').textContent=='★ '+GO[6][2]&&$('say').textContent==GO[7][1]&&!document.querySelector('.pu'),'a test that floods wins star 7; the bar shows goal 8; nothing pulses while the result is on show');rules();
 /* goal 8 wins only in the Heavy storm: with another storm picked the Heavy button pulses, with the Heavy storm picked and not tested the Test button pulses. The Heavy result is put back after */
 r0=NR;f0=NF;$('nst2').onclick();ck(NK==2&&pu('nst1'),'goal 8 on show and the Monster storm picked: the Heavy button pulses');$('nst0').onclick();ck(NK===0&&pu('nst1'),'goal 8 on show and the Light storm picked: the Heavy button pulses');$('nst1').onclick();ck(NK==1&&!NR&&pu('ntest'),'goal 8 on show and the Heavy storm picked and not tested: the Test button pulses');NF=f0;nshow(r0);bar();$('nst2').onclick({detail:2});ck(NK==1&&NR,'the second tap of a double tap on a storm button is ignored');$('nst2').onclick({detail:1});ck(NK==2,'a single tap on a storm button picks the storm');$('nst1').onclick({detail:1});NF=f0;nshow(r0);bar();
 NB=1;tap('p',2);$('nst2').onclick();$('ntest').onclick();ck(PS[2]===0&&NK==1&&NR&&pud()==1,'taps wait while a test plays');NB=0;
 STEP=0;tap('p',2);ck(PS[2]==1&&STEP==1&&gr()==4&&!pud()&&!NR&&nr().indexOf('This is Drip Road')==0&&pu('ntest')&&!$('fo3').hidden,'a tap on pipe 3 makes it medium with a note and clears the result; the Test button pulses');
 $('ntest').onclick();ck(nr()=='Manhole 4 floods! You fixed manhole 3, but the flood moved along to manhole 4. A modeller checks the whole line.'&&$('fo3').hidden&&TRY[7]==1&&!GOT[7]&&$('np3').getAttribute('fill')=='#e63946','the flood moves along: a miss for goal 8, and the test puts the lesson away');
 tap('p',3);$('ntest').onclick();ck(nr()=='No floods! Every pipe copes with this storm. Your fix worked! This is what a modeller looks for.'&&$('nres').firstChild.className=='ok'&&snd[snd.length-1]=='dry'&&GOT[7]&&stars()==n0+2&&$('fo3').textContent=='★ '+GO[7][2]&&$('say').textContent==GO[8][1],'pipes 3 and 4 bigger: no flood, the dry sound, star 8');
 $('ntest').onclick();ck(nr()=='No floods! Every pipe copes with this storm. This storm is no problem for these pipes.'&&TRY[8]==1,'a dry test after a dry test does not say the fix worked, and is a miss for goal 9');
 tap('p',0);tap('p',1);ck(!document.querySelector('.pu'),'goal 9: nothing pulses until every pipe is big');
 $('nst2').onclick();ck(!document.querySelector('.pu'),'goal 9 with the Monster storm picked: still nothing pulses until every pipe is big');
 $('ntest').onclick();ck(nr()=='Manhole 3 floods! Try bigger pipes. Can anything stop a Monster storm?'&&!GOT[8]&&TRY[8]==2&&$('say').textContent=='Hint: '+GO[8][3],'a Monster test before every pipe is big wins no star 9; two misses bring the hint');
 $('nst1').onclick();tap('p',2);ck(PS.join()=='2,2,2,2'&&STEP==5&&pu('nst2'),'every pipe big: the Monster button pulses');
 $('nst2').onclick();ck(NK==2&&NF==-2&&$('nst2').getAttribute('aria-pressed')=='true'&&$('nst1').getAttribute('aria-pressed')=='false'&&pu('ntest'),'Monster picked: the Test button pulses');
 $('ntest').onclick();ck(nr()=='Manholes 3 and 4 flood! Even the biggest pipes cannot beat a Monster storm.'&&pud()==2&&GOT[8]&&stars()==n0+3&&$('st3').textContent=='★★★'&&$('fo3').textContent=='★ '+GO[8][2]&&$('say').hidden&&$('nxb').textContent=='All stars here! Next job →'&&pu('nxb'),'Monster with every pipe big: star 9, and the bar offers the next job');
 tap('p',1);ck(PS[1]===0&&STEP==5,'in job 3 small comes after big, with no note');
 $('ntest').onclick();ck(nr()=='Manholes 2 and 4 flood! Try bigger pipes. Can anything stop a Monster storm?'&&NF==1,'Monster with a small pipe 2: a flood that now starts further up the line has not moved along');
 tap('p',1);tap('p',1);$('ntest').onclick();ck(PS.join()=='2,2,2,2'&&NF==2&&nr()=='Manholes 3 and 4 flood! Even the biggest pipes cannot beat a Monster storm.','with every pipe big the words say that nothing beats a Monster storm, even when the flood has just moved from manhole 2 to manhole 3');
 tap('p',0);tap('p',1);$('ntest').onclick();ck(PS.join()=='0,0,2,2'&&NF==1&&nr()=='Manholes 2 and 4 flood! Try bigger pipes. Can anything stop a Monster storm?','Monster with small pipes 1 and 2');
 tap('p',1);tap('p',1);$('ntest').onclick();ck(PS.join()=='0,2,2,2'&&nr()=='Manholes 3 and 4 flood! You fixed manhole 2, but the flood moved along to manhole 3. A modeller checks the whole line.','in a Monster storm with a pipe that is not big, a flood that moved along says so');
 tap('p',3);$('nst0').onclick();$('ntest').onclick();ck(PS[3]===0&&nr()=='Manhole 4 floods! Find the red pipe and tap it to make it bigger. Then test again.','the Light storm floods where pipe 4 is small, and job 3 shows no flood numbers');
 $('nst1').onclick();$('ntest').onclick();ck(nr()=='Manhole 4 floods! Find the red pipe and tap it to make it bigger. Then test again.'&&NF==3,'the Heavy storm floods manhole 4 where pipe 4 is small');
 tap('p',2);$('ntest').onclick();ck(PS[2]===0&&nr()=='Manholes 3 and 4 flood! Find the red pipe and tap it to make it bigger. Then test again.'&&NF==2,'a flood that now starts further up the line has not moved along');
 /* job 4 like a player: each level is won by its cheapest plan, and not by a plan that costs too much */
 $('nxb').onclick();ck(JOB==4&&!$('j3').hidden&&$('h3').textContent=='Job 4 of 5: Pick the fix'&&$('st3').textContent=='☆☆☆☆'&&$('say').textContent==GO[9][1]&&!document.querySelector('.pu'),'job 4 opens in the same section: goal 10, nothing pulses');
 ck(li==1&&PS.join()=='1,0,2,2'&&nr()=='A Heavy storm floods Soggy Lane. Fix it with 2 coins, then test.'&&pud()==1&&$('np1').getAttribute('fill')=='#e63946'&&NR&&!TRY[9]&&NF==-2&&!STEP,'level 1 shows its flood at once, with no miss');
 ck(!$('nco').hidden&&nc()=='Spent 0 of 2 coins'&&$('nco').querySelectorAll('.cn').length==2&&!$('nco').querySelector('.u')&&$('nst').hidden&&$('nlg').textContent=='Bigger pipe: 2 coins.'&&!document.querySelector('#nt .tz[data-t]'),'level 1: two coins, one storm, no tank');rules();
 tap('p',2);ck(PS[2]==2&&NR&&!STEP,'a pipe that starts big stays big');
 tap('p',1);tap('p',1);ck(PS[1]==2&&STEP==2&&nc()=='Spent 4 of 2 coins: too many!'&&$('nco').querySelector('.no')&&$('nco').querySelectorAll('.u').length==2,'over the coins: red words');
 $('ntest').onclick();ck(nr()=='No floods, but that costs 4 coins. Soggy Lane has 2. Find a cheaper way.'&&$('nres').firstChild.className=='no'&&!GOT[9]&&TRY[9]==1,'a plan that costs too much wins no star');
 $('ntest').onclick();ck(TRY[9]==2&&!GOT[9]&&$('say').textContent=='Hint: Too many coins! Keep tapping a pipe to shrink it.','over the coins after two misses with a pipe over its start size: the bar says to shrink a pipe, not the hint of the goal');
 tap('p',1);ck(PS[1]===0&&STEP==2&&nc()=='Spent 0 of 2 coins','in job 4 the start size comes after big, and the coins come back');
 tap('p',1);ck(nc()=='Spent 2 of 2 coins'&&$('nco').querySelectorAll('.u').length==2&&pu('ntest')&&$('say').textContent=='Hint: '+GO[9][3],'pipe 2 to medium costs 2 coins, and at 2 of 2 coins the bar keeps the hint of the goal');
 $('ntest').onclick();ck(nr()=='No floods, and you spent 2 of 2 coins!'&&$('nres').firstChild.className=='ok'&&GOT[9]&&stars()==n0+4&&WAIT&&$('nxb').textContent=='You won a star! Next →'&&pu('nxb')&&$('fo3').textContent=='★ '+GO[9][2],'level 1 is won by pipe 2 to medium');
 $('nxb').onclick();ck(li==2&&!WAIT&&$('fo3').hidden&&!STEP&&$('say').textContent==GO[10][1]&&nr()=='A Heavy storm floods Drip Road. Fix it with 3 coins, then test.'&&document.querySelectorAll('#nt .tz[data-t]').length==4&&$('nlg').textContent=='Bigger pipe: 2 coins. Tank: 3 coins.','Next loads level 2, with a dotted box at each manhole');rules();
 tap('p',2);tap('p',3);$('ntest').onclick();ck(nr()=='No floods, but that costs 4 coins. Drip Road has 3. Find a cheaper way.'&&!GOT[10],'level 2 with two bigger pipes costs 4 coins: no star');
 tap('p',2);tap('p',2);tap('p',3);ck(PS.join()=='1,1,0,1'&&nc()=='Spent 0 of 3 coins'&&STEP==3,'the pipes are back at their start sizes');
 tap('t',2);ck(TK.join()=='0,0,1,0'&&STEP==4&&nc()=='Spent 3 of 3 coins'&&gr()==4&&$('nk2').getAttribute('height')=='0'&&$('nt').querySelectorAll('[stroke-dasharray]').length==3,'a tap on a dotted box digs a tank for 3 coins, with a note: the tank is empty, three dotted boxes are left');
 $('ntest').onclick();ck(nr()=='No floods, and you spent 3 of 3 coins!'&&GOT[10]&&$('np2').getAttribute('fill')=='#f0b000'&&$('nk2').getAttribute('height')=='56'&&!pud()&&$('fo3').textContent=='★ '+GO[10][2],'level 2 is won by a tank at manhole 3: the tank is full, its pipe is yellow, not red, and there is no puddle');rules();
 tap('t',2);ck(!TK[2]&&STEP==4&&nc()=='Spent 0 of 3 coins'&&!$('fo3').hidden,'a tap on a tank fills it in again, with no note');
 $('nxb').onclick();ck(li==3&&$('say').textContent==GO[11][1]&&nr()=='A Heavy storm floods Plop Hill. Fix it with 5 coins, then test.'&&pud()==2&&$('nt').innerHTML.indexOf('>pump<')>0&&$('nt').innerHTML.indexOf('>pipe 4<')<0&&$('nlg').textContent=='Bigger pipe: 2 coins. Tank: 3 coins. Stronger pump: 1 coin.','level 3: the last link is a pump, and two manholes flood');rules();
 tap('p',3);ck(nc()=='Spent 1 of 5 coins'&&$('nco').querySelectorAll('.u').length==1,'a stronger pump costs 1 coin');
 $('ntest').onclick();ck(nr()=='It still floods: 2 buckets in all. Tap a red pipe to make it bigger, or dig a tank. Then test again.'&&TRY[11]==1,'level 3: the pump alone is not enough');
 tap('p',3);tap('t',0);tap('t',1);$('ntest').onclick();ck(nr()=='It still floods: 1 bucket in all. And that costs 6 coins. Plop Hill has 5.'&&TRY[11]==2&&$('say').textContent=='Hint: Too many coins! Tap a tank again to fill it in.','one bucket, over the coins with two tanks and no pipe over its start size; two misses bring the tank sentence of the coins hint');tap('p',3);ck(ncost()==7&&$('say').textContent=='Hint: Too many coins! Tap a tank again to fill it in.','over the coins with the pump big and two tanks: the pump is not a pipe to shrink, so the bar says to fill a tank in');tap('p',3);
 tap('t',0);tap('p',3);$('ntest').onclick();ck(nr()=='No floods, and you spent 4 of 5 coins!'&&GOT[11]&&stars()==n0+6&&$('nk1').getAttribute('height')=='28'&&$('np1').getAttribute('fill')=='#f0b000'&&$('np3').getAttribute('fill')=='#5fbf7a'&&!pud(),'level 3 is won by the pump to big and a tank at manhole 2: the tank holds 2 of its 4 buckets, so it is half full; the pump gets 11 of 16, so it is green');
 $('nxb').onclick();ck(li==4&&NK==2&&$('say').textContent==GO[12][1]&&!$('nst').hidden&&$('nst0').hidden&&!$('nst1').hidden&&!$('nst2').hidden&&$('nst2').getAttribute('aria-pressed')=='true'&&nr()=='A Monster storm floods Splash Street by 18 buckets.'&&pud()==3&&!document.querySelector('.pu'),'level 4 opens with the Monster storm picked and its flood on show');rules();
 tap('t',1);ck(nr()=='Now test the Monster storm.'&&pu('ntest'),'a change before any Monster test asks for the Monster test');tap('t',1);$('ntest').onclick();ck(nr()=='It still floods: 18 buckets in all. Stopping the Monster storm here costs 14 coins. Splash Street has 7. Try the Heavy storm.'&&TRY[12]==1&&pu('nst1'),'level 4 Monster says it costs 14 coins, and the Heavy button pulses');
 tap('t',1);ck(nr()=='Test again, or try the Heavy storm.'&&pu('nst1'),'after a change the Monster line says to test again or try the Heavy storm, and the Heavy button still pulses');tap('t',2);tap('p',3);$('ntest').onclick();ck(ncost()==7&&nr()=='It still floods: 4 buckets in all. Only 4 buckets! That is the best anyone can do with 7 coins.'&&!GOT[12],'the best 7 coins can do in a Monster storm: 4 buckets');
 tap('p',0);$('ntest').onclick();ck(ncost()==9&&nr()=='It still floods: 4 buckets in all. Stopping the Monster storm here costs 14 coins. Splash Street has 7. Try the Heavy storm.','4 buckets for 9 coins is not the best 7 coins can do');ck($('say').textContent=='Hint: Too many coins! Tap a tank again to fill it in.','level 4 over the coins with a tank dug: the bar says to fill a tank in, also when a pipe is over its start size');tap('p',0);tap('p',0);
 tap('p',1);tap('p',2);tap('t',3);$('ntest').onclick();ck(ncost()==14&&nr()=='No floods, but that costs 14 coins. Splash Street has 7. Try the Heavy storm.'&&!GOT[12],'stopping the Monster storm costs 14 coins: no star, and no cheaper way to look for');
 tap('t',1);tap('t',2);tap('t',3);$('nst1').onclick();ck(NK==1&&NF==-2&&ncost()==5&&gr()==4&&nr()=='A Heavy storm floods Splash Street. Fix it with 7 coins, then test.'&&$('nst1').getAttribute('aria-pressed')=='true'&&pu('ntest'),'picking the Heavy storm clears the result and keeps the plan');
 $('ntest').onclick();ck(nr()=='No floods, and you spent 5 of 7 coins! The Monster storm would still flood here by 12 buckets.'&&GOT[12]&&stars()==n0+7&&$('st3').textContent=='★★★★'&&$('nxb').textContent=='All stars here! Next job →'&&pu('nxb')&&$('np0').getAttribute('fill')=='#5fbf7a'&&$('np1').getAttribute('fill')=='#f0b000','level 4 is won by pipes 2 and 3 to medium and the pump to big; pipe 2 gets 7 of 10, so it is yellow');
 go(3);ck(li===0&&PS.join()=='1,1,0,1'&&!NR&&$('nco').hidden&&$('nt').innerHTML===BK[1],'job 3 opens fresh again');go(4);ck(li==4&&NK==2&&pud()==3,'with every star won, job 4 opens level 4 to play with');
 ['note','spill','dry'].forEach(function(k){SFX[k]=sv[k]});
 /* job 5, the town map. dp: the pipes from each manhole down to the works, counted here by walking the map. rid(c) is a manhole whose ride is c pipes */
 $('nx').onclick();ck(JOB==5&&!$('j5').hidden&&$('j3').hidden&&$('st5').textContent=='☆☆'&&$('say').textContent==GO[13][1]&&$('nx').textContent=='Finish →'&&stars()==13&&!document.querySelector('.pu'),'job 5 opens with 13 stars won, and nothing pulses: the map is the thing to tap');
 var np=ND.length-1,cn=function(k){return document.querySelectorAll('#nw [data-k='+k+']').length},dp=ND.map(function(n,i){var c=0;for(;i>0&&c<999;i=ND[i].p)c++;return i?-1:c}),rid=function(c){return dp.indexOf(c)},far=rid(20),one=rid(1),
  pnt=function(i){return ND[i].x.toFixed(0)+','+ND[i].y.toFixed(0)},ln=function(i){for(var s=[];i>=0;i=ND[i].p)s.push(pnt(i));return 'M'+s.join('L')},seg=function(){return $('nwp')?$('nwp').getAttribute('d').split('L').length-1:-1},
  dat=function(){return $('nwd').style.transform.replace(/[^\d,]/g,'')},nwt=function(){return $('nwe').textContent},uid=function(){return [].every.call(document.querySelectorAll('[id]'),function(e){return $(e.id)==e})},
  /* a tap on the map at manhole i, through the map's own handler */
  flu=function(i){var r=$('nw').getBoundingClientRect(),b=parseFloat(getComputedStyle($('nw')).borderLeftWidth)||0;$('nw').onclick({clientX:r.left+b+ND[i].x*(r.width-2*b)/700,clientY:r.top+b+ND[i].y*(r.height-2*b)/420})};
 ck(np==138,'pipe count '+np);ck(ND.every(function(n,i){var j=i,g=0;while(j>0&&g++<999)j=ND[j].p;return j===0}),'every pipe drains to the works');
 ck(document.querySelectorAll('#nw [data-k=tr] path,#nw [data-k=br] path').length==np,'drawn pipes equal counted pipes');
 ck(cn('tk')==3&&cn('pu')==3&&cn('sp')==4&&cn('wo')==1&&cn('tr')==1,'map icons');ck(Math.max.apply(null,W.slice(1))>W[ND.length-1]+2,'pipes thicker downstream');
 ck($('nws').textContent=='This pretend town: 138 pipes, 138 manholes, about 14 km of pipe, 3 tanks, 3 pump stations, 4 spill doors and 1 outfall. All pretend.'&&!/\d[.,]\d/.test($('j5').textContent),'the line under the map: whole numbers only');
 ck(dp.indexOf(-1)<0&&dp.filter(function(c){return c>14}).length==43&&Math.max.apply(null,dp)==20&&dp.lastIndexOf(20)==far&&NWM==20&&dp.lastIndexOf(1)==one&&ND[one].p===0,'the rides: 43 manholes give 15 pipes or more, the longest is 20 pipes from one manhole only, and one manhole is next to the works');
 ck(ND.every(function(n,i){return !i||near(n.x,n.y)==i}),'a tap right on a manhole finds that manhole');
 ck(nwt()==NWO&&NWO=='Tap anywhere on the map to flush a toilet there.'&&!$('nwr').firstChild&&!NWB&&!NSEL&&!$('nw').classList.contains('on')&&!$('nwq').open&&$('nwl').parentNode==$('nwq')&&$('nwl').children.length==6&&$('fo5').hidden&&$('nw').innerHTML===BK[0],'the map as the job opens: the saved picture, no flush, and the six part buttons inside the closed What is everything?');rules();
 /* a flush that is held back, to watch it ride: later() waits here. From the manhole next to the works it rides 1 pipe and wins star 14 only */
 snd=[];['flush','tick','star'].forEach(function(k){sv[k]=SFX[k];SFX[k]=function(){snd.push(k)}});q=[];later=function(f,ms){LW[ms]=(LW[ms]||0)+1;q.push(f)};
 flu(one);ck(NWB==1&&q.length==1&&snd.join()=='flush'&&nwt()=='Whoosh!'&&$('nw').classList.contains('on')&&$('nwp').getAttribute('d')=='M'+pnt(one)+'L586,350'&&seg()==1&&dat()==pnt(one)&&stars()==13,'a flush starts with its sound: the orange line runs from the manhole to the works, the dot sits on the manhole, the water runs');
 flu(far);$('nwl').children[2].onclick();ck(q.length==1&&NWB==1&&!NSEL&&seg()==1&&snd.join()=='flush','a tap on the map and a part button wait while a flush rides');
 q.shift()();ck(nwt()=='Whoosh! 1 pipe...'&&dat()=='586,350'&&snd.join()=='flush,tick'&&q.length==1&&NWB==1&&stars()==13,'the dot rides one pipe with a tick and the line counts it: no star before it arrives');
 q.shift()();ck(!NWB&&!q.length&&nwt()=='Your flush went through 1 pipe to the works.'&&snd.join()=='flush,tick,star'&&!$('nw').classList.contains('on')&&GOT[13]&&!GOT[14]&&stars()==14&&$('tot').textContent=='★ 14/15'&&$('st5').textContent=='★☆'&&!$('fo5').hidden&&$('fo5').textContent=='★ '+GO[13][2]&&$('say').textContent==GO[14][1]&&!TRY[14]&&seg()==1&&uid(),'from the manhole next to the works the flush rides 1 pipe and wins star 14 only; its line stays on the map');rules();
 /* shorter rides while goal 15 is on show are misses, and two bring the hint. 14 pipes is not long enough */
 flu(rid(14));ck(q.length==1&&$('fo5').hidden&&seg()==14&&$('nwp').getAttribute('d')==ln(rid(14)),'a new flush puts the lesson away and draws its own line along the pipes');
 q.shift()();q.shift()();ck(nwt()=='Whoosh! 2 pipes...'&&dat()==pnt(ND[ND[rid(14)].p].p),'the count goes up as the dot rides');for(i=0;q.length&&i<99;i++)q.shift()();
 ck(!NWB&&nwt()=='Your flush went through 14 pipes to the works.'&&dat()=='586,350'&&!GOT[14]&&TRY[14]==1&&$('say').textContent==GO[14][1]&&$('fo5').hidden,'a ride of 14 pipes is too short for star 15: a miss');
 /* a flush that is cut short: the child leaves the job, or leaves and comes back before the dot has moved */
 flu(far);q.shift()();go(1);q.shift()();ck(!q.length&&!NWB&&!$('nwr').firstChild&&!$('nw').classList.contains('on')&&nwt()==NWO&&!GOT[14]&&TRY[14]==1,'a flush stops when the child leaves the job: no star and no miss');
 go(5);flu(far);go(1);go(5);ck(!NWB&&!$('nwr').firstChild&&nwt()==NWO&&q.length==1,'the map is fresh when the job opens again');q.shift()();ck(!q.length&&!$('nwr').firstChild&&!GOT[14]&&TRY[14]==1,'a flush from before the job opened again stops');
 later=lt;flu(rid(5));ck(nwt()=='Your flush went through 5 pipes to the works.'&&TRY[14]==2&&$('say').textContent=='Hint: '+GO[14][3]&&!GOT[14],'two short rides bring the hint');rules();
 /* What is everything? holds the six part buttons. A button shows its parts bright and says what they are; a flush puts all back */
 $('nwq').open=true;rules();$('nwl').querySelector('[data-k=tk]').onclick();
 ck($('nw').classList.contains('hl')&&document.querySelectorAll('#nw .sel').length==3&&nwt()==NWT.tk&&$('nwl').querySelector('.sel').textContent=='Storage tanks'&&!$('nwr').firstChild&&TRY[14]==2,'a part button shows its parts bright, says what they are, and takes the flush line off the map');rules();
 $('nwl').querySelector('[data-k=tk]').onclick();ck(!$('nw').classList.contains('hl')&&!NSEL&&nwt()==NWO&&!document.querySelector('.sel'),'the same button again puts all back');
 ck([].every.call($('nwl').children,function(b){var t=NWT[b.getAttribute('data-k')];return t&&t.indexOf(b.textContent+'. ')==0&&t.length<116}),'each part text starts with the name on its button and is short enough for three lines');
 $('nwl').children[0].onclick();ck(NSEL=='tr'&&document.querySelectorAll('#nw .sel').length==1,'the trunk is picked');flu(rid(2));
 ck(!NSEL&&!$('nw').classList.contains('hl')&&!document.querySelector('.sel')&&nwt()=='Your flush went through 2 pipes to the works.'&&seg()==2&&TRY[14]==3,'a tap on the map flushes and clears the highlight: it picks no part');
 /* a ride of 15 pipes wins star 15 */
 snd=[];flu(rid(15));ck(nwt()=='Your flush went through 15 pipes to the works.'&&seg()==15&&GOT[14]&&stars()==15&&$('tot').textContent=='★ 15/15'&&$('st5').textContent=='★★'&&!$('fo5').hidden&&$('fo5').textContent=='★ '+GO[14][2]&&$('say').hidden&&!$('nxb').hidden&&$('nxb').textContent=='All stars here! Finish →'&&pu('nxb')&&snd.join()=='flush'+Array(16).join(',tick')+',star','a ride of 15 pipes wins star 15: a tick for each pipe, 15 stars, and the bar offers the finish');rules();
 /* with every star won the map is a toy: the flush from each manhole rides its own pipes down to the works and says its own count */
 for(i=1;i<=np;i++){flu(i);ck(seg()==dp[i]&&$('nwp').getAttribute('d')==ln(i)&&dat()=='586,350'&&!NWB&&nwt()==(dp[i]==20?'20 pipes! That is the longest ride in town.':'Your flush went through '+dp[i]+(dp[i]>1?' pipes':' pipe')+' to the works.'),'the flush from manhole '+i+' rides '+dp[i]+' pipes')}
 ck(stars()==15&&TRY[14]==3&&$('fo5').hidden,'free play wins nothing and loses nothing');
 /* the deepest manhole on a map with no star yet: one flush wins both stars, and both lessons show */
 GOT[13]=GOT[14]=0;TRY[14]=0;go(5);ck(stars()==13&&$('st5').textContent=='☆☆'&&$('say').textContent==GO[13][1]&&!$('nwr').firstChild&&nwt()==NWO,'job 5 with its stars taken away again');
 snd=[];flu(far);ck(nwt()=='20 pipes! That is the longest ride in town.'&&seg()==20&&$('nwp').getAttribute('d')==ln(far)&&GOT[13]&&GOT[14]&&stars()==15&&!TRY[14]&&!$('fo5').hidden&&$('fo5').textContent=='★ '+GO[13][2]+'★ '+GO[14][2]&&$('fo5').querySelector('br')&&$('nxb').textContent=='All stars here! Finish →'&&pu('nxb')&&snd.join()=='flush'+Array(21).join(',tick')+',star,star','the flush from the deepest manhole counts 20 pipes and wins both stars, with both lessons');rules();
 ['flush','tick','star'].forEach(function(k){SFX[k]=sv[k]});
 /* the finish with all 15 stars */
 snd=[];['fin','lit'].forEach(function(k){sv[k]=SFX[k];SFX[k]=function(a){snd.push(k+(a==null?'':a))}});
 $('nxb').onclick();ck(JOB==6&&!$('j6').hidden&&$('j5').hidden&&$('nav').hidden&&$('say').textContent=='You did my dad\'s job!'&&!$('say').hidden&&$('nxb').hidden&&!document.querySelector('.pu'),'Finish opens the finish');
 ck($('fr').textContent=='You are the Chief Modeller of Puddlewick! 15 of 15 stars.'&&$('fs').children.length==15&&$('fs').textContent==Array(16).join('★')&&document.querySelectorAll('#fs .on').length==15&&$('fm').hidden&&snd.join()=='fin'+GO.map(function(g,k){return ',lit'+k}).join(''),'15 stars: the tune, every star lit with its own soft note, the top rank, and no Get the missing stars');rules();
 ck($('fl').children.length==5&&[].every.call($('fl').children,function(b,j){return b.firstChild.textContent==stars(j+1)&&b.lastChild.textContent==FJ[j]})&&$('fl').textContent.indexOf('☆')<0,'five lines say what my dad does, each with the stars of its job');
 ck($('j6').textContent.indexOf('Find the flush that rides '+Math.max.apply(null,dp)+' pipes. On Splash Street, get the Monster flood down to '+mf+' buckets with '+LV[4].b+' coins.')>0&&$('j6').textContent.indexOf('Now ask my dad: has your copy ever been wrong?')>0,'the extra hard line says what the map and the levels can really do');
 ck(typeof $('fag').onclick=='function'&&$('fag').textContent=='Play again'&&uid(),'Play again is there, and no two parts of the page share a name');
 for(i=0;i<5;i++){go(6);$('fl').children[i].onclick();ck(JOB==i+1&&!$('j'+SEC[i+1]).hidden&&$('j6').hidden&&!$('nav').hidden,'line '+(i+1)+' of the finish opens job '+(i+1))}
 /* the rank for the stars won, and where Get the missing stars leads: [stars, rank, job] */
 [[0,'a Puddle Spotter',1],[5,'a Puddle Spotter',2],[6,'a Pipe Tester',3],[10,'a Pipe Tester',4],[11,'a Flood Fixer',4],[14,'a Flood Fixer',5],[15,'the Chief Modeller of Puddlewick',0]].forEach(function(a){var n=a[0];GOT=[];for(i=0;i<n;i++)GOT[i]=1;go(6);
  ck($('fr').textContent=='You are '+a[1]+'! '+n+' of 15 stars.'&&$('tot').textContent=='★ '+n+'/15'&&document.querySelectorAll('#fs .on').length==n&&$('fs').textContent==Array(n+1).join('★')+Array(16-n).join('☆')&&$('fm').hidden==(n>14),'the finish with '+n+' stars');rules();
  if(a[2]){$('fm').onclick();ck(JOB==a[2]&&$('j6').hidden,'with '+n+' stars Get the missing stars opens job '+a[2])}});
 /* the heading and the bar of the finish: 5 stars tried the job, 6 did it */
 GOT=[];go(6);$('fl').children[2].onclick({detail:2});ck(JOB==6,'the second tap of a double tap on a line of the finish is ignored');$('fl').children[2].onclick({detail:1});ck(JOB==3,'a single tap on a line of the finish opens its job');[[5,'tried'],[6,'did']].forEach(function(a){GOT=[];for(i=0;i<a[0];i++)GOT[i]=1;go(6);ck(document.querySelector('#j6 h2').textContent=='You '+a[1]+' my dad\'s job!'&&$('say').textContent=='You '+a[1]+' my dad\'s job!','with '+a[0]+' stars the heading and the bar say "You '+a[1]+' my dad\'s job!"')});
 GOT=[];for(i=0;i<15;i++)GOT[i]=i!=4&&i!=14;go(6);ck($('fr').textContent=='You are a Flood Fixer! 13 of 15 stars.'&&$('fl').children[1].firstChild.textContent=='★☆★'&&$('fl').children[4].firstChild.textContent=='★☆','stars won out of order');$('fm').onclick();ck(JOB==2,'Get the missing stars opens the job of the first goal not won');
 /* the stars light one by one: later() waits here. A row from an earlier visit stops */
 GOT=[1,1,1];q=[];later=function(f,ms){LW[ms]=(LW[ms]||0)+1;q.push(f)};snd=[];go(6);ck(snd.join()=='fin'&&q.length==1&&!document.querySelector('#fs .on')&&$('fs').textContent==Array(16).join('☆'),'the finish opens with its tune and 15 empty stars');
 q.shift()();ck(document.querySelectorAll('#fs .on').length==1&&$('fs').firstChild.textContent=='★'&&snd.join()=='fin,lit0'&&q.length==1,'the first star lights with a soft note');
 go(6);ck(!document.querySelector('#fs .on')&&q.length==2,'the finish opens again with empty stars');q.shift()();ck(!document.querySelector('#fs .on')&&q.length==1,'the row from the earlier visit stops');
 for(i=0;q.length&&i<99;i++)q.shift()();ck(i==4&&document.querySelectorAll('#fs .on').length==3&&$('fs').textContent=='★★★'+Array(13).join('☆'),'three stars light for three stars won, and then nothing runs on');
 go(6);q.shift()();go(1);for(i=0;q.length&&i<99;i++)q.shift()();ck(i==1&&document.querySelectorAll('#fs .on').length==1,'the stars stop lighting when the child leaves the finish');
 later=lt;['fin','lit'].forEach(function(k){SFX[k]=sv[k]});go(6);
 $('mu').onclick();ck(MUTE&&$('mu').getAttribute('aria-pressed')=='false','sound off');$('mu').onclick();ck(!MUTE&&$('mu').getAttribute('aria-pressed')=='true'&&!AC,'sound on again, still no sound in test mode');
 /* leave the page fresh */
 GOT=[];TRY=[];STEP=0;XE='';reset();S.x2=false;$('r').value=6;li=0;nload();bi=0;bload();nwNew();$('nwq').open=false;go(1);
 ck(!stars()&&$('tot').textContent=='★ 0/15'&&$('st1').textContent=='☆☆☆'&&$('say').textContent==GO[0][1]&&$('go').classList.contains('pu')&&$('xt').hidden&&$('pw').hidden&&$('fo1').hidden&&!$('go').disabled&&$('rv').textContent=='6'&&!S.x2&&!S.spills&&!busy()&&li===0&&!NR&&!NB&&$('nt').innerHTML===BK[1]&&bi===0&&$('br').innerHTML+$('bc').innerHTML==b1&&$('bcap').textContent==BL[0].c&&$('btest').hidden&&$('fo2').hidden
  &&!NWB&&!NSEL&&nwt()==NWO&&!$('nwq').open&&$('fo5').hidden&&$('nw').innerHTML.replace(/ class=""/g,'')===BK[0]&&$('j6').hidden&&!$('nav').hidden&&later==lt&&uid(),'the self-test leaves a fresh page');
 /* added in the refactor: the waits of the page, in ms. A change here changes a timing the child sees */
 later=lw0;ck(Object.keys(LW).sort(function(a,b){return a-b}).join()=='90,120,250,500,4000','the waits of the page are 90, 120, 250, 500 and 4000 ms, it asked for '+Object.keys(LW).join());
 /* added in the refactor: a fingerprint of the words of the goals, hints, lessons, job names, finish lines and map parts. If you change words on purpose, put the new number here */
 for(o=JSON.stringify([GO,JN,FJ,NWT]),u=0,i=0;i<o.length;i++)u=(u*31+o.charCodeAt(i))|0;ck(u==-1423084503,'the words of the tables changed: the fingerprint is '+u);
 return 'PASS'}
