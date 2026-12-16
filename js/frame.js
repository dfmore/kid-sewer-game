/* frame.js: the 15 goals, the stars, the hints, the bar, and moving between jobs.
   Owns: GO JN SEC GOT TRY JOB WAIT PH EN PU cur() stars() hint() bar() star() miss() act() go().
   Wires: Back, Next, the wide button of the bar, the sound button.
   Uses names of the job files (S, BT, LV, li, PS, TK, ncost, fhead): they are read only when a function runs, after every file has loaded. */
/* jobs, goals and stars. GO: [job, what the bar says (a list means steps, picked by PH), what you found out, hint after two misses] */
var GO=[
  [1,'Press Make it rain.','Rain runs off the roofs into the pipes. The tank holds it and the pump sends it on to be cleaned.'],
  [1,'Make a huge storm: rain 9 or 10.','Too much rain! The tank filled up, so dirty water spilled into the river. Stopping that is my dad\'s job.','Slide the rain to 9 or 10. Then make it rain.'],
  [1,'Save the fish. Dig an extra tank, then make it rain 10.','The fish are safe! But dirty water spilled first. My dad tests storms on a computer copy instead.','Press Dig an extra tank. Then make it rain 10.'],
  [2,['Tap the 4 manhole lids on Drip Road.','Join the dots: tap one dot, then the next.'],'My dad calls the dots nodes and the lines links. The whole copy is a model. That is why he is a modeller.','Tap a dot. Then tap the dot next to it.'],
  [2,'Now copy Puddlewick, with its tank and pump.','In the copy a tank is a dot and a pump is a line. Now the computer knows the whole town.','Find a pipe in the town. Join the same two dots.'],
  [2,['This copy was made in a rush. Press Test the copy.','Add the missing pipes. Then test again.'],'A copy with a mistake gives wrong answers. So my dad always checks his copy against the real town.','See red dots? A pipe is missing by them. Add it.'],
  [3,'Press Test the storm. Where does it flood?','You found the flood! The red pipe is too small for this storm, so water comes up out of the manhole.','Try a bigger storm. Then press Test the storm.'],
  [3,'Stop the flood. Tap the red pipe to make it bigger.','No more flood! Did it move along first? A modeller checks the whole line.','Use the Heavy storm. Tap a red pipe, then test again.'],
  [3,'Make every pipe big. Then test the Monster storm.','Even the biggest pipes flood in a Monster storm. Nobody can build for every storm.','Tap each pipe until it says big. Then Monster storm.'],
  [4,'Soggy Lane has 2 coins. Stop the flood.','You spent only what you needed. Medium was big enough.','Make pipe 2 medium. Nothing else.'],
  [4,'Drip Road has 3 coins. Tap a dotted box to dig a tank.','One tank beat two bigger pipes. A bigger pipe passes the water on. A tank holds it back.','Dig a tank above pipe 3. Nothing else.'],
  [4,'Plop Hill has 5 coins. New: a stronger pump costs 1.','A stronger pump is cheap, but here it is not enough alone. My dad mixes fixes to find the cheapest plan.','Pump big and a tank above pipe 2. Nothing else.'],
  [4,'Splash Street has 7 coins. Which storm can it stop?','My dad shows what each choice costs. The town decides.','Tap Heavy storm. Then make the red pipes bigger.'],
  [5,'Tap the map to flush a toilet there.','Everything you flush rides the pipes downhill to the works to be cleaned.'],
  [5,'Find a flush that rides 15 pipes or more.','A long ride! A real town has thousands of pipes, and my dad\'s copy has every one.','Flush far from the works, at the end of a long branch.']];
/* JN job names. SEC[job] is the number of the section that shows the job (jobs 3 and 4 share section 3; 6 is the finish).
   EN[job] is run when the job (or its next level) opens. PU[job](k) returns the id of the control to pulse for goal k. */
var JN=['Make a storm','Build the copy','Test a storm','Pick the fix','The whole town'],SEC=[0,1,2,3,3,5,6],GOT=[],TRY=[],JOB=1,WAIT=0,PH=0,EN=[],PU=[];
function cur(j){
  for(var i=0;i<GO.length;i++)if(GO[i][0]==j&&!GOT[i])return i;
  return -1
}
/* stars(j): the ★☆ row of job j. stars(): how many stars are won. */
function stars(j){
  var s='',n=0,i;
  for(i=0;i<GO.length;i++)if(!j||GO[i][0]==j){
    s+=GOT[i]?'★':'☆';
    n+=GOT[i]?1:0
  }
  return j?s:n
}
/* the hint of goal k, or '' when none shows: after two misses; none for goal 6 before the copy was tested; goal 3 with the extra tank dug shows the hint of goal 2;
   job 4 over the coins says how to get back under: shrink a pipe that is over its start size (not the pump), else fill a tank in; on Splash Street (level 4) the tank sentence shows while a tank is dug, since the pipes all start small */
function hint(k){
  var L,h=GO[k][3],i;
  if(!(TRY[k]>1&&h)||k==5&&!BT)return '';
  if(k==2&&S.x2)h=GO[1][3];
  if(JOB==4&&ncost()>(L=LV[li]).b){
    h='Too many coins! Tap a tank again to fill it in.';
    if(li<4||TK.join('')==0)for(i=0;i<4;i++)if(PS[i]>L.ps[i]&&!(L.pu&&i==3))h='Too many coins! Keep tapping a pipe to shrink it.'
  }
  return 'Hint: '+h
}
function bar(){
  var k=cur(JOB),e=$('st'+SEC[JOB]),o=document.querySelector('.pu'),nx=JOB<6&&(WAIT||k<0),y=$('say'),t,id,z;
  $('tot').textContent='★ '+stars()+'/15';
  if(e)e.textContent=stars(JOB);
  if(k>=0)t=[].concat(GO[k][1]);
  $('say').textContent=JOB>5?fhead(stars()):nx?'':hint(k)||t[Math.min(PH,t.length-1)];
  $('say').hidden=nx;
  $('nxb').hidden=!nx;
  $('nxb').textContent=WAIT&&k>=0?'You won a star! Next →':JOB>4?'All stars here! Finish →':'All stars here! Next job →';
  id=JOB>5?'':nx?'nxb':PU[JOB]?PU[JOB](k):'';
  if(o)o.classList.remove('pu');
  if(id&&$(id))$(id).classList.add('pu');
  /* the words must fit their two lines: on a phone whose own font is wide, make them smaller, never cut them */
  y.style.fontSize='';
  for(z=14;z>10&&y.scrollHeight>y.clientHeight+1;z--)y.style.fontSize=z+'px'
}
function star(k){
  if(GOT[k])return;
  GOT[k]=1;
  PH=0;
  sfx('star');
  var f=$('fo'+SEC[GO[k][0]]);
  f.textContent='★ '+GO[k][2];
  f.hidden=false;
  WAIT=GO[k][0]==2||GO[k][0]==4?1:0;
  bar()
}
/* a try that did not win the goal on show. After two, the bar shows the hint. */
function miss(){
  var k=cur(JOB);
  if(k>=0&&!WAIT){
    TRY[k]=(TRY[k]||0)+1;
    bar()
  }
}
/* the child started something new: put the last "what you found out" line away */
function act(){
  if(!WAIT)$('fo'+SEC[JOB]).hidden=true
}
function go(j){
  JOB=Math.max(1,Math.min(6,j));
  WAIT=0;
  PH=0;
  [1,2,3,5,6].forEach(function(n){
    $('j'+n).hidden=SEC[JOB]!=n
  });
  $('in').hidden=JOB>1;
  $('bk').hidden=JOB<2;
  $('nx').textContent=JOB>4?'Finish →':'Next job →';
  $('nav').hidden=JOB>5;
  if(JOB<6)$('fo'+SEC[JOB]).hidden=true;
  if(EN[JOB])EN[JOB]();
  bar();
  scrollTo(0,0)
}
$('bk').onclick=function(){
  go(JOB-1)
};
$('nx').onclick=function(){
  go(JOB+1)
};
/* the next level opens with the button the bar names whole on the screen: on a short phone the page scrolls up to it */
$('nxb').onclick=function(){
  var q,d;
  if(WAIT&&cur(JOB)>=0){
    WAIT=0;
    PH=0;
    $('fo'+SEC[JOB]).hidden=true;
    EN[JOB]();
    bar();
    q=document.querySelector('.pu');
    d=q?q.getBoundingClientRect().bottom+4-innerHeight:0;
    if(d>0)scrollBy(0,d)
  }else go(JOB+1)
};
$('mu').onclick=function(){
  MUTE=!MUTE;
  if(MG)MG.gain.value=MUTE?0:.5;
  this.textContent=MUTE?'🔇':'🔊';
  this.setAttribute('aria-pressed',!MUTE)
};
