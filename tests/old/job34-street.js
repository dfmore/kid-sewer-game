/* job34-street.js: jobs 3 and 4, test a storm and pick the fix (stars 7 to 13). One street of four houses.
   Owns: NSZ NST LV li PS TK NK NF net() ncost() ndraw() NR NB NI ntot() nshow() nload() nend() and the rest of the jobs.
   Wires: the storm buttons, taps on the street, Test the storm. Sets EN[3], EN[4], PU[3] and PU[4].
   tools/bake.js runs the drawing code of this file: keep its section comment that begins 'one pipe line for jobs 3 and 4' and the line that begins 'function nload'. */
/* one pipe line for jobs 3 and 4: four houses and four manholes in a row, steady peak flows. Job 3 is level 0, job 4 is levels 1 to 4 */
var NSZ=[['small',6],['medium',10],['big',16]],NST=[['Light storm',.5],['Heavy storm',1],['Monster storm',2]],
/* levels: n name, q water from each house, ps start sizes, st storms offered (the first is picked), b coins, tk tanks allowed, pu the last link is a pump */
LV=[{n:'Drip Road',q:[3,3,4,3],ps:[1,1,0,1],st:[1,0,2]},
  {n:'Soggy Lane',q:[4,4,2,2],ps:[1,0,2,2],st:[1],b:2},
  {n:'Drip Road',q:[3,3,4,3],ps:[1,1,0,1],st:[1],b:3,tk:1},
  {n:'Plop Hill',q:[5,3,3,2],ps:[1,0,1,1],st:[1],b:5,tk:1,pu:1},
  {n:'Splash Street',q:[2,5,2,5],ps:[0,0,0,1],st:[2,1],b:7,tk:1,pu:1}],li=0,PS=[],TK=[],NK=1,NF=-2;
/* storm s on pipe sizes ps: for each manhole what its pipe gets (f) and can take (c), what its tank holds back (t, up to 4 buckets) and what floods out (fl) */
function net(s,ps,q,tk){
  var inn=0,o=[],i,f,c,t;
  for(i=0;i<4;i++){
    f=inn+q[i]*s;
    c=NSZ[ps[i]][1];
    t=tk&&tk[i]?Math.min(4,Math.max(0,f-c)):0;
    o.push({f:f,c:c,t:t,fl:Math.max(0,f-c-t)});
    inn=Math.min(c,f)
  }
  return o
}
/* the coins spent, worked out from how the level stands now, so undo is free: a pipe size 2, a pump size 1, a tank 3 */
function ncost(){
  var L=LV[li],c=0,i;
  for(i=0;i<4;i++)c+=(PS[i]-L.ps[i])*(L.pu&&i==3?1:2)+(TK[i]?3:0);
  return c
}
/* the picture: the street from the side. o is a test result, shown for the first n pipes (no o: untested, every pipe grey).
   It only builds a string, because tools/bake.js runs it outside a browser. The tap zones (class tz) go on top */
function ndraw(o,n){
  var L=LV[li],s='<rect width=540 height=300 fill="#bfe3ff"/><rect y=94 width=540 height=206 fill="#c9a77a"/><rect y=94 width=540 height=7 fill="#8fd16a"/>',fd='',z='',i,x,h,w,r,t,u;
  s+='<rect x=4 y=4 width='+(L.n.length*12+16)+' height=28 rx=5 fill="#fff" stroke="#243" stroke-width=3 /><text x='+(L.n.length*6+12)+' y=25 font-size=20 font-weight=700 text-anchor=middle fill="#243">'+L.n+'</text>';
  for(i=0;i<4;i++){
    x=30+130*i;
    h=94-12-5*L.q[i];
    w=[10,18,28][PS[i]];
    r=o&&i<n?o[i]:0;
    u=x+(i<3?65:60);
    /* the house (more water, taller house: its body has the id nh and the number of its manhole) and its drain to the manhole */
    s+='<path d="M'+(x+53)+' 94V107H'+x+'" fill=none stroke="#7a4a1e" stroke-width=5 /><rect id=nh'+i+' x='+(x+47)+' y='+h+' width=36 height='+(94-h)+' fill="#ffb4a2" stroke="#243" stroke-width=3 /><path d="M'+(x+43)+' '+h+'L'+(x+65)+' '+(h-16)+'L'+(x+87)+' '+h+'Z" fill="#c1121f" stroke="#243" stroke-width=3 stroke-linejoin=round /><rect x='+(x+59)+' y=80 width=12 height=14 fill="#7a4a21" />';
    /* the pipe to the next manhole, then the manhole: shaft, chamber and lid */
    s+='<rect id=np'+i+' x='+x+' y='+(212-w/2)+' width='+(i<3?130:125)+' height='+w+' fill="'+(!r?'#b8c0c8':r.fl>0?'#e63946':r.f/r.c>=.7?'#f0b000':'#5fbf7a')+'" stroke="#243" stroke-width=3 />';
    s+='<rect x='+(x-5)+' y=98 width=10 height=98 fill="'+(r&&r.fl>0?'#8a5a2b':'#8d969e')+'" stroke="#243" stroke-width=2 /><rect x='+(x-8)+' y=194 width=16 height=36 fill="#555" stroke="#243" stroke-width=2 /><rect x='+(x-12)+' y=91 width=24 height=8 rx=2 fill="#555" stroke="#243" stroke-width=2 />';
    if(L.pu&&i==3){
      t=[13,16,19][PS[i]];
      s+='<circle cx='+u+' cy=212 r='+t+' fill="#ffd166" stroke="#243" stroke-width=3 /><path d="M'+u+' '+(216-t)+'V'+(208+t)+'M'+(u+4-t)+' 212H'+(u-4+t)+'" stroke="#243" stroke-width=4 />'
    }
    /* where tanks are allowed: a dotted box, or the dug tank with the water it holds (the water has the id nk and the number of its manhole) */
    if(L.tk){
      t=r?56*r.t/4:0;
      s+=(TK[i]?'<rect x='+(x+7)+' y=112 width=90 height=56 fill="#eef7ff" /><rect id=nk'+i+' x='+(x+7)+' y='+(168-t)+' width=90 height='+t+' fill="#8a5a2b" /><rect x='+(x+7)+' y=112 width=90 height=56 fill="none" stroke="#243" stroke-width=3 />':'<rect x='+(x+7)+' y=112 width=90 height=56 fill="#fff" fill-opacity=.25 stroke="#243" stroke-width=4 stroke-dasharray="1 8" stroke-linecap=round />')+'<text x='+(x+52)+' y=147 font-size=20 text-anchor=middle fill="#243"'+(TK[i]?' stroke="#eef7ff" stroke-width=5 stroke-linejoin=round paint-order=stroke':'')+'>tank</text>';
      z+='<rect class=tz data-t='+i+' x='+(x-2)+' y=100 width=108 height=80 fill="#fff" fill-opacity=0 />'
    }
    if(r&&r.fl>0)fd+='<path d="M'+x+' 90V76" stroke="#8a5a2b" stroke-width=8 stroke-linecap=round /><ellipse cx='+x+' cy=95 rx='+(18+3*r.fl)+' ry=7 fill="#8a5a2b" /><text x='+Math.max(40,x)+' y=66 font-size=20 font-weight=700 text-anchor=middle fill="#b3261e">Floods!</text>';
    s+='<text x='+u+' y=254 font-size=20 text-anchor=middle fill="#243">'+(L.pu&&i==3?'pump':'pipe '+(i+1))+'</text><text x='+u+' y=284 font-size=22 font-weight=700 text-anchor=middle fill="#243">'+NSZ[PS[i]][0]+'</text>';
    z+='<rect class=tz data-p='+i+' x='+x+' y=190 width='+(i<3?130:120)+' height=110 fill="#fff" fill-opacity=0 />'
  }
  $('nt').innerHTML=s+'<text x=534 y=190 font-size=20 text-anchor=end fill="#243">works →</text>'+fd+z
}
/* NR the result on show (null: untested), NB 1 while a test plays, NI counts the loads and the tests (a test from before a load stops) */
var NR=null,NB=0,NI=0;
/* all the buckets of flood in a result */
function ntot(o){
  return o[0].fl+o[1].fl+o[2].fl+o[3].fl
}
/* show the level as it stands, with the result o (null: untested): the picture, the picked storm, the coins, the opening words.
   Only a level that opens has a result here: a Monster storm then says how much it floods, and after a change it asks for a test, or to test again or try the Heavy storm once a Monster test was made */
function nshow(o){
  var L=LV[li],c=ncost(),s='',i;
  NR=o;
  ndraw(o,4);
  for(i=0;i<3;i++)$('nst'+i).setAttribute('aria-pressed',i==NK);
  for(i=0;i<L.b;i++)s+='<i class="cn'+(i<c?' u':'')+'"></i>';
  if(L.b)$('nco').innerHTML=s+(c>L.b?' <span class=no>Spent '+c+' of '+L.b+' coins: too many!</span>':' Spent '+c+' of '+L.b+' coins');
  $('nres').textContent=!L.b?'This is '+L.n+' in the computer copy. Test a storm on it.':NK>1?(o?'A Monster storm floods '+L.n+' by '+ntot(o)+' buckets.':(NF>-2?'Test again, or try the Heavy storm.':'Now test the Monster storm.')):'A Heavy storm floods '+L.n+'. Fix it with '+L.b+' coins, then test.';
  $('ntest').disabled=false;
  $('ntest').textContent='Test the storm'
}
/* load level li: start sizes, no tanks, its first storm. A job 4 level shows its flood at once */
function nload(){
  var L=LV[li],i;
  PS=L.ps.slice();
  TK=[0,0,0,0];
  NK=L.st[0];
  NF=-2;
  NB=0;
  NI++;
  $('nco').hidden=!L.b;
  $('nst').hidden=L.st.length<2;
  for(i=0;i<3;i++)$('nst'+i).hidden=L.st.indexOf(i)<0;
  $('nlg').innerHTML=L.b?'Bigger pipe: 2 coins.'+(L.tk?' Tank: 3 coins.':'')+(L.pu?' Stronger pump: 1 coin.':''):'<i class=cn style="background:#5fbf7a"></i>Green: room. <i class=cn style="background:#f0b000"></i>Yellow: nearly full. <i class=cn style="background:#e63946"></i>Red: flooding. Tap a pipe to change its size.';
  nshow(L.b?net(NST[NK][1],PS,L.q,TK):null)
}
/* the storm buttons: picking a storm clears the result. A tap that is the second of a double tap (e.detail over 1) is ignored: it lands on the page that has just opened */
NST.forEach(function(s,i){
  var b=document.createElement('button');
  b.id='nst'+i;
  b.innerHTML=s[0].replace(' ',' <span>')+'</span>';
  b.onclick=function(e){
    if(e&&e.detail>1||NB||NK==i)return;
    NK=i;
    NF=-2;
    nshow(null);
    bar()
  };
  $('nst').appendChild(b)
});
/* a tap in the picture. A pipe: one size bigger (after big comes small in job 3, and its start size in job 4). A dotted box: dig the tank, or fill it in.
   What grows or costs plays a note. Any change clears the result */
$('nt').onclick=function(e){
  var z=e.target.closest('.tz'),L=LV[li],i,v;
  if(!z||NB)return;
  i=z.getAttribute('data-t');
  if(i!=null){
    TK[i]=TK[i]?0:1;
    if(TK[i])sfx('step')
  }
  else{
    i=+z.getAttribute('data-p');
    v=PS[i]<2?PS[i]+1:L.b?L.ps[i]:0;
    if(v==PS[i])return;
    if(v>PS[i])sfx('step');
    PS[i]=v
  }
  nshow(null);
  bar()
};
/* the test plays down the line: every quarter of a second the next pipe takes its colour with a note, and a manhole that floods gets its puddle.
   Taps wait until it is over. k is the goal on show when it starts */
$('ntest').onclick=function(){
  if(NB)return;
  var L=LV[li],o=net(NST[NK][1],PS,L.q,TK),id=++NI,k=cur(JOB),i=0;
  act();
  NB=1;
  NR=null;
  $('ntest').disabled=true;
  $('ntest').textContent='Testing...';
  $('nres').textContent='Testing the '+NST[NK][0]+'...';
  (function step(){
    if(id!=NI)return;
    if(SEC[JOB]!=3){
      NB=0;
      return nshow(null)
    }
    if(i>3)return nend(o,k);
    ndraw(o,i+1);
    sfx('note',[0,2,3,5][i]);
    if(o[i].fl>0)sfx('spill');
    i++;
    later(step,250)
  })()
};
/* the end of a test: the verdict in bold, one sentence of advice, the stars. NF keeps the first flooding manhole of the last test of this storm (-1: none, -2: no test yet) */
function nend(o,k){
  var L=LV[li],b=L.b,c=ncost(),t=ntot(o),g=PS.join('')=='2222',m=[],f,v,a,i;
  for(i=0;i<4;i++)if(o[i].fl>0)m.push(i+1);
  f=m.length?m[0]-1:-1;
  if(!b){
    if(f<0){
      v='No floods! Every pipe copes with this storm.';
      a=NF<0?'This storm is no problem for these pipes.':'Your fix worked! This is what a modeller looks for.'
    }
    else{
      v=m.length<2?'Manhole '+m[0]+' floods!':'Manholes '+m.slice(0,-1).join(', ')+' and '+m[m.length-1]+' flood!';
      /* with every pipe big nothing is left to fix, so those words come before the ones for a flood that moved along */
      a=NK>1&&g?'Even the biggest pipes cannot beat a Monster storm.':NF>=0&&f>NF?'You fixed manhole '+(NF+1)+', but the flood moved along to manhole '+(f+1)+'. A modeller checks the whole line.':NK>1?'Try bigger pipes. Can anything stop a Monster storm?':'Find the red pipe and tap it to make it bigger. Then test again.'
    }
  }
  else if(f<0){
    if(c>b){
      v='No floods, but that costs '+c+' coins. '+L.n+' has '+b+'.';
      a=NK>1?'Try the Heavy storm.':'Find a cheaper way.'
    }
    else{
      v='No floods, and you spent '+c+' of '+b+' coins!';
      i=NK<2&&L.st.length>1?ntot(net(2,PS,L.q,TK)):0;
      a=i?'The Monster storm would still flood here by '+i+' bucket'+(i==1?'':'s')+'.':''
    }
  }
  else{
    v='It still floods: '+t+' bucket'+(t==1?'':'s')+' in all.';
    a=NK>1?(t<5&&c<=b?'Only '+t+' buckets! That is the best anyone can do with '+b+' coins.':'Stopping the Monster storm here costs 14 coins. '+L.n+' has '+b+'. Try the Heavy storm.'):c>b?'And that costs '+c+' coins. '+L.n+' has '+b+'.':'Tap a red pipe to make it bigger'+(L.tk?', or dig a tank':'')+'. Then test again.'
  }
  NB=0;
  NR=o;
  NF=f;
  $('ntest').disabled=false;
  $('ntest').textContent='Test the storm';
  $('nres').innerHTML='<b class='+(f<0&&!(c>b)?'ok':'no')+'>'+v+'</b> '+a;
  if(f<0)sfx('dry');
  if(!b){
    if(f>=0)star(6);
    if(NK==1&&f<0)star(7);
    if(NK>1&&g)star(8)
  }else if(NK==1&&f<0&&c<=b)star(8+li);
  if(k>=0&&!GOT[k])miss();
  bar()
}
/* jobs 3 and 4 share section j3: the heading says which one is on show. Job 3 is level 0. Job 4 opens the level of its first goal not won (level 4 when all are won) */
EN[3]=EN[4]=function(){
  var k=cur(4);
  li=JOB<4?0:k<0?4:k-8;
  $('h3').textContent='Job '+JOB+' of 5: '+JN[JOB-1];
  STEP=0;
  nload()
};
/* the pulse: the Test button while the picture is untested. Goal 7 with a result that has no flood: the next bigger storm. Goal 8 wins only in the Heavy storm, so the Heavy button pulses while another storm is picked.
   Goal 9: nothing until every pipe is big, then the Monster button. Level 4 after a Monster test: the Heavy button */
PU[3]=PU[4]=function(k){
  var g=PS.join('')=='2222';
  return NB||k==8&&!g?'':k==8&&NK<2?'nst2':k==7&&NK!=1?'nst1':k==6&&NR&&NF<0&&NK<2?'nst'+(NK+1):li>3&&NK>1&&NF>-2?'nst1':NR?'':'ntest'
};
nload();
