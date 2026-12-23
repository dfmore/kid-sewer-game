/* job1-storm.js: job 1, make a storm (stars 1 to 3). The storm picture, the tank, the pump, the river.
   Owns: S reset() PUMP STORM cap() storm() tick() msg() XE XU draw() tell() play() last RUN busy() loop() kick().
   Wires: the rain slider, Make it rain, the pump, the extra tank, taps on the picture. Sets EN[1] and PU[1]. */
/* job 1, the storm. S.rr is the rain of this storm (read once, when it starts), s0 the spills before it, g the goal on show when it started */
var S;
function reset(){
  S={L:0,st:0,sp:0,spills:0,spilling:false,dirt:0,ext:0,pump:true,rn:0,rr:0,s0:0,g:-1,x2:S?S.x2:false}
}
reset();
var PUMP=4,STORM=25;
function cap(){
  return S.x2?200:100
}
function storm(){
  if(S.st>0)return;
  S.st=STORM;
  S.rr=+$('r').value;
  S.s0=S.spills;
  S.g=cur(1)
}
function tick(d){
  var dr=Math.min(d,S.st),rn=S.st>0?S.rr:0,was=S.spilling,c=cap();
  S.rn=rn;
  S.st=Math.max(0,S.st-d);
  S.spilling=false;
  S.L=Math.max(0,S.L+rn*dr-(S.pump?PUMP:0)*d);
  if(S.L>c+.01){
    S.sp+=S.L-c;
    S.L=c;
    S.spilling=true;
    if(!was)S.spills++
  }else if(S.L>c)S.L=c;
  S.dirt=S.spilling?Math.min(1,S.dirt+d/8):Math.max(0,S.dirt-d/60);
  if(S.spilling)S.ext=Math.min(1,S.ext+d/8);
  if(S.dirt===0)S.ext=0
}
function msg(){
  var n=S.rn>0,o=S.pump?'':'Pump off! ';
  return S.spilling?o+'The tank is full, so brown water spills out of the spill door. The river turns brown and the fish are sad!':!S.pump?(n?o+'The tank fills up fast.':S.L>0?o+'The water stays in the tank.':o+'Switch it on, or the tank fills up fast.'):n&&S.rn<=PUMP?(S.L>0?'Gentle rain. The pump keeps up and the tank is emptying.':'Gentle rain. The pump keeps up, so the tank stays empty. The fish are happy.'):n?'It is raining hard. Brown water runs down the pipes into the tank.':S.L>0?'The storm is over. The pump is emptying the tank.':S.dirt>0?'The river is slowly clearing. Soon the fish will be happy again.':S.spills?'All clean again. The fish are happy.':'Pick how hard it rains, then press Make it rain.'
}
/* XE: what a tapped part says. It shows in the talk line until the time XU */
var XE='',XU=0;
function draw(){
  var f=S.L/cap(),n=S.rn>0,v=+$('r').value,w=S.st>0||S.L>0,x=XE&&Date.now()<XU;
  ['w1','w2'].forEach(function(i){
    var h=110*f;
    $(i).setAttribute('height',h);
    $(i).setAttribute('y',310-h)
  });
  $('t2').setAttribute('opacity',S.x2?1:0);
  $('rain').style.opacity=n?1:0;
  $('cl').setAttribute('fill',n?'#8b9bab':'#fff');
  $('ce').style.display=(S.st>0?S.rr:v)>8?'':'none';
  $('fa').style.opacity=n?1:0;
  $('fb').style.opacity=n?1:0;
  var on=S.pump&&S.L>0;
  $('fc').style.opacity=on?1:0;
  $('fd').style.opacity=on?1:0;
  $('od').style.opacity=on?1:0;
  $('bl').setAttribute('class',on?'on':'');
  $('pw').textContent=S.pump?'Pump is on: tap to turn off':'Pump is off: tap to turn on';
  $('pw').className=S.pump?'':'off';
  $('pw').setAttribute('aria-pressed',S.pump);
  $('pm').style.animationPlayState=on?'running':'paused';
  $('wk').classList.toggle('on',on);
  $('so').style.opacity=S.spilling?1:0;
  $('sd').style.opacity=S.spilling?1:0;
  $('sc').style.setProperty('--d',Math.max(.4,1.6-S.rn*.12)+'s');
  var sad=S.dirt>0;
  $('mo').setAttribute('d',sad?'M543 318Q547 311 551 318':'M544 313Q547 317 550 313');
  var c2=sad?'#7d8ea3':'#ff9f1c';
  $('fbd').setAttribute('fill',c2);
  $('ftl').setAttribute('fill',c2);
  $('tea').style.opacity=sad?1:0;
  $('oh').style.opacity=sad?1:0;
  $('dt').setAttribute('x',460-460*S.ext);
  $('dt').setAttribute('width',860*S.ext);
  $('dt').style.opacity=.8*Math.min(1,S.dirt*2);
  $('sc2').textContent=S.spills;
  $('lv').textContent=Math.round(f*100)+'%';
  $('rv').textContent=v;
  $('ms').textContent=x?XE:msg();
  $('pin').classList.toggle('ex',!!x);
  $('go').disabled=S.st>0||on||S.dirt>0;
  $('go').textContent=S.st>0?'It is raining...':on?'Emptying the tank...':S.dirt>0?'River clearing...':'Make it rain';
  $('xr').hidden=!GOT[1];
  $('xt').hidden=!GOT[1];
  $('xt').disabled=w;
  $('xt').textContent=S.x2?'Fill the extra tank back in':'Dig an extra tank';
  $('xn').textContent=!GOT[1]||!w?'':S.pump?'Wait for the tank to empty.':'Turn the pump on to empty the tank.';
  $('pw').hidden=!GOT[2]
}
$('r').oninput=function(){
  draw();
  bar()
};
$('go').onclick=function(){
  if(S.st>0||S.pump&&S.L>0||S.dirt>0)return;
  act();
  XE='';
  storm();
  rain(S.rr/25);
  if(S.rr>8)sfx('thunder');
  draw();
  kick()
};
$('pw').onclick=function(){
  S.pump=!S.pump;
  draw();
  kick()
};
$('xt').onclick=function(){
  if(S.st>0||S.L>0)return;
  S.x2=!S.x2;
  draw();
  bar()
};
/* a tapped part says what it is in the talk line, for 2 seconds plus 1 second for each 10 letters */
function tell(n){
  XE=n.getAttribute('data-e');
  if(n.id=='fish'){
    sfx('fish');
    XE='Blub! '+XE
  }
  XU=Date.now()+2000+100*XE.length;
  draw();
  later(draw,XU-Date.now()+100)
}
Array.prototype.forEach.call(document.querySelectorAll('#sc [data-n]'),function(n){
  var b=document.createElement('button');
  b.textContent=n.getAttribute('data-n');
  b.onclick=function(){
    tell(n)
  };
  $('tp').appendChild(b)
});
$('sc').onclick=function(e){
  var n=e.target.closest('[data-e]');
  if(n)tell(n)
};
/* one step of the game: the storm maths, then the sounds, the stars and the misses */
function play(d){
  var st=S.st,sp=S.spilling,n=stars();
  tick(d);
  if(S.spilling&&!sp){
    sfx('spill');
    star(0);
    star(1)
  }
  if(st>0&&!S.st){
    rain(0);
    star(0);
    if(S.x2&&S.rr>8&&S.spills==S.s0)star(2);
    if(S.g>=0&&!GOT[S.g])miss()
  }
  if(stars()>n)XE=''
}
/* the loop runs only while job 1 is on show and something moves. Game time is 4 times real time in the rain and 12 times after it */
var last=0,RUN=0;
function busy(){
  return JOB==1&&(S.st>0||S.rn>0||S.dirt>0||S.pump&&S.L>0)
}
function loop(now){
  var d=last?Math.min(.1,(now-last)/1000):.016;
  last=now;
  if(JOB==1){
    play(d*(S.st>0?4:12));
    draw()
  }
  if(busy())requestAnimationFrame(loop);
  else{
    RUN=last=0;
    rain(0);
    $('sc').classList.add('idle')
  }
}
function kick(){
  if(!RUN&&busy()){
    RUN=1;
    $('sc').classList.remove('idle');
    requestAnimationFrame(loop)
  }
}
EN[1]=function(){
  draw();
  kick();
  if(S.st>0)rain(S.rr/25)
};
PU[1]=function(k){
  return k==2&&!S.x2?'xt':k&&$('r').value<9?'rl':'go'
};
