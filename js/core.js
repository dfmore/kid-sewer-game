/* core.js: test mode, the one timer of the page, and the sound.
   Owns: TEST later() AC MG NZ RG MUTE au() env() tone() hiss() rain() NOTE STEP SFX sfx().
   Uses $ from the inline script in dads-job.html. Loads first. */
/* test mode: no sound, no waiting */
var TEST=location.hash=='#test';
function later(f,ms){
  if(TEST)f();
  else setTimeout(f,ms)
}
/* sound: made in the browser, starts at the first tap. Nothing may depend on hearing it. */
var AC,MG,NZ,RG,MUTE=0;
function au(){
  if(TEST)return;
  try{
    var C=window.AudioContext||window.webkitAudioContext,i,d;
    if(!C)return;
    if(!AC){
      AC=new C();
      MG=AC.createGain();
      MG.gain.value=MUTE?0:.5;
      MG.connect(AC.destination);
      NZ=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
      d=NZ.getChannelData(0);
      for(i=0;i<d.length;i++)d[i]=Math.random()*2-1
    }
    if(AC.state!='running'&&!document.hidden)AC.resume()
  }catch(e){}
}
document.addEventListener('click',au,true);
document.addEventListener('touchend',au,true);
document.addEventListener('visibilitychange',function(){
  try{
    if(AC)AC[document.hidden?'suspend':'resume']()
  }catch(e){}
});
function env(g,t,d,v){
  g.gain.setValueAtTime(v,t);
  g.gain.exponentialRampToValueAtTime(.001,t+d);
  g.connect(MG)
}
/* a note: f Hz for d seconds. o.t start delay, o.g glide to this Hz, o.w wave shape, o.v loudness */
function tone(f,d,o){
  if(!AC)return;
  o=o||{};
  var t=AC.currentTime+(o.t||0),s=AC.createOscillator(),g=AC.createGain();
  s.type=o.w||'sine';
  s.frequency.setValueAtTime(f,t);
  if(o.g)s.frequency.exponentialRampToValueAtTime(o.g,t+d);
  env(g,t,d,o.v||.3);
  s.connect(g);
  s.start(t);
  s.stop(t+d+.05)
}
/* filtered noise: filter at f Hz for d seconds. o.g glide, o.q sharpness, o.lp low-pass (else band-pass), o.t, o.v */
function hiss(f,d,o){
  if(!AC)return;
  o=o||{};
  var t=AC.currentTime+(o.t||0),s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=NZ;
  s.loop=true;
  b.type=o.lp?'lowpass':'bandpass';
  b.Q.value=o.q||1;
  b.frequency.setValueAtTime(f,t);
  if(o.g)b.frequency.exponentialRampToValueAtTime(o.g,t+d);
  env(g,t,d,o.v||.3);
  s.connect(b);
  b.connect(g);
  s.start(t);
  s.stop(t+d+.05)
}
/* the rain: one looped noise, v is its loudness (0 stops it) */
function rain(v){
  if(!AC||!RG&&!v)return;
  try{
    if(!RG){
      var s=AC.createBufferSource(),b=AC.createBiquadFilter();
      RG=AC.createGain();
      RG.gain.value=0;
      s.buffer=NZ;
      s.loop=true;
      b.type='bandpass';
      b.frequency.value=2000;
      b.Q.value=.7;
      s.connect(b);
      b.connect(RG);
      RG.connect(MG);
      s.start(0)
    }
    RG.gain.setTargetAtTime(v,AC.currentTime,.1)
  }catch(e){}
}
var NOTE=[523,587,659,784,880,1047,1175,1319,1568],STEP=0,
SFX={star:function(){
  tone(880,.15);
  tone(1320,.35,{t:.15})
},
  step:function(){
  tone(NOTE[STEP++%9],.09,{w:'triangle'})
},
  note:function(i){
  tone(NOTE[i],.16,{w:'triangle'})
},
  bad:function(){
  tone(330,.15,{g:300,w:'square',v:.12})
},
  spill:function(){
  hiss(1800,.5,{g:300,lp:1});
  tone(600,.5,{g:300,v:.2})
},
  thunder:function(){
  hiss(500,.9,{lp:1,v:.6})
},
  fish:function(){
  tone(500,.2,{g:900})
},
  flush:function(){
  hiss(2000,.5,{g:300,q:2})
},
  tick:function(){
  tone(1200,.03,{w:'square',v:.08})
},
  dry:function(){
  tone(1047,.12);
  tone(1568,.25,{t:.12})
},
  fin:function(){
  [523,659,784,1047,784,1047].forEach(function(f,i){
    tone(f,.2,{t:i*.14,w:'triangle'})
  })
}};
/* play a sound by name. A sound that fails is skipped; a wrong name is an error */
function sfx(n,a){
  var f=SFX[n];
  try{
    f(a)
  }catch(e){
    if(!f)throw e
  }
}
