/* job5-town.js: job 5, the whole town (stars 14 and 15). The map of 138 pipes and the flush.
   Owns: RY ry() sdiv() ND W TRK BR addn() nok() near() nwBuild() NWT NSEL NWO NWM NWB NWI nwPick() nwNew() nwFlush().
   Wires: taps on the map, the six part buttons. Sets EN[5].
   tools/bake.js runs the drawing code of this file: keep its section comment that begins 'one pretend network' and the line that begins 'var NWT'. */
/* one pretend network: a tree of pipes drained by a trunk into the works */
var RY=[[0,330],[100,332],[200,350],[300,366],[400,376],[500,384],[600,392],[700,394]];
function ry(x){
  for(var i=1;i<RY.length;i++)if(x<=RY[i][0]){
    var a=RY[i-1],b=RY[i];
    return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])
  }
  return 394
}
function sdiv(P){
  var L=[P[0]],i,a,b,n,k,d;
  for(i=1;i<P.length;i++){
    a=P[i-1];
    b=P[i];
    d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    n=Math.max(1,Math.round(d/30));
    for(k=1;k<=n;k++)L.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])
  }
  return L
}
var ND=[],W=[],TRK=[[60,60],[110,100],[150,140],[210,170],[260,215],[330,240],[390,275],[450,290],[520,310],[555,330],[586,350]],
BR=[[[30,200],[70,185],[110,160],[150,140]],[[150,60],[175,100],[195,135],[210,170]],[[110,290],[160,262],[215,235],[260,215]],[[300,120],[310,170],[322,210],[330,240]],[[330,330],[360,305],[390,275]],[[470,170],[465,220],[455,255],[450,290]],[[600,200],[570,250],[540,285],[520,310]],[[690,318],[650,318],[620,322],[555,330]]];
function addn(x,y,p,g){
  ND.push({x:x,y:y,p:p,g:g});
  return ND.length-1
}
function nok(x,y){
  return x>8&&x<692&&y>8&&y<ry(x)-10&&!(x>565&&y>325)
}
(function(){
  var L=sdiv(TRK),ids=[],k,prev=addn(L[L.length-1][0],L[L.length-1][1],-1,'o');
  ids[L.length-1]=prev;
  for(k=L.length-2;k>=0;k--){
    prev=addn(L[k][0],L[k][1],prev,'t');
    ids[k]=prev
  }
  function J(pt){
    for(var q=0;q<L.length;q++)if(Math.abs(L[q][0]-pt[0])<.01&&Math.abs(L[q][1]-pt[1])<.01)return ids[q];
    throw new Error('junction')
  }
  BR.forEach(function(B){
    var Lb=sdiv(B),pv=J(B[B.length-1]),m,bn=[];
    for(m=Lb.length-2;m>=0;m--){
      pv=addn(Lb[m][0],Lb[m][1],pv,'b');
      bn.push(pv)
    }
    bn.forEach(function(id,m){
      var n=ND[id],pa=ND[n.p],dx=n.x-pa.x,dy=n.y-pa.y,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,sd=m%2?1:-1,px=-uy*sd,py=ux*sd,x1=n.x+px*24+ux*6,y1=n.y+py*24+uy*6,x2=x1+(px*.6+ux*.8)*24,y2=y1+(py*.6+uy*.8)*24;
      var x3=x2+(px*.3+ux*.95)*22,y3=y2+(py*.3+uy*.95)*22;
      if(nok(x1,y1)&&nok(x2,y2)){
        var t1=addn(x1,y1,id,'b'),t2=addn(x2,y2,t1,'b');
        if(nok(x3,y3))addn(x3,y3,t2,'b')
      }
    })
  })
})();
function near(x,y,g){
  var b=-1,d=1e9,i,e;
  for(i=1;i<ND.length;i++){
    if(g&&ND[i].g!=g)continue;
    e=Math.hypot(ND[i].x-x,ND[i].y-y);
    if(e<d){
      d=e;
      b=i
    }
  }
  return b
}
function nwBuild(){
  var n=ND.length,sz=[],i,s,P={t:'',b:''},ov='',ar='',mh='',a,p,w,mx,my,u,l,c,k;
  for(i=0;i<n;i++)sz[i]=1;
  for(i=n-1;i>0;i--)sz[ND[i].p]+=sz[i];
  for(i=1;i<n;i++){
    a=ND[i];
    p=ND[a.p];
    w=W[i]=Math.min(11,1.6+Math.sqrt(sz[i])*.8);
    P[a.g]+='<path d="M'+a.x.toFixed(0)+' '+a.y.toFixed(0)+'L'+p.x.toFixed(0)+' '+p.y.toFixed(0)+'" stroke-width='+w.toFixed(1)+' />';
    ov+='M'+a.x.toFixed(0)+' '+a.y.toFixed(0)+'L'+p.x.toFixed(0)+' '+p.y.toFixed(0);
    mh+='<circle cx='+a.x.toFixed(0)+' cy='+a.y.toFixed(0)+' r=2 />';
    if(a.g=='t'||i%2==0){
      mx=(a.x+p.x)/2;
      my=(a.y+p.y)/2;
      l=Math.hypot(p.x-a.x,p.y-a.y)||1;
      u=[(p.x-a.x)/l,(p.y-a.y)/l];
      s=2+w*.45;
      ar+='<path d="M'+(mx+u[0]*s).toFixed(1)+' '+(my+u[1]*s).toFixed(1)+'L'+(mx-u[0]*s*.6-u[1]*s*.7).toFixed(1)+' '+(my-u[1]*s*.6+u[0]*s*.7).toFixed(1)+'L'+(mx-u[0]*s*.6+u[1]*s*.7).toFixed(1)+' '+(my-u[1]*s*.6-u[0]*s*.7).toFixed(1)+'Z" />'
    }
  }
  var o='<polygon points="0,330 '+RY.map(function(r){
    return r[0]+','+r[1]
  }).join(' ')+' 700,420 0,420" fill="#8fc4ec"/><text x=14 y=380 font-size=16 fill="#fff" stroke="#243" stroke-width=4 paint-order=stroke>river</text>';
  o+='<g data-k=tr fill=none stroke="#2f5f9a" stroke-linecap=round>'+P.t+'</g><g data-k=br fill=none stroke="#6f95c4" stroke-linecap=round>'+P.b+'</g>';
  o+='<path id=nwf class=f style="opacity:.85;stroke-width:1.6px" d="'+ov+'"/><g id=nwa fill="#fff">'+ar+'</g><g fill="#243">'+mh+'</g>';
  [[210,170],[330,240],[450,290]].forEach(function(q){
    c=ND[near(q[0],q[1],'t')];
    o+='<g data-k=tk><rect x='+(c.x+5)+' y='+(c.y+5)+' width=18 height=16 fill="#eef7ff" stroke="#243" stroke-width=2 /><rect x='+(c.x+7)+' y='+(c.y+13)+' width=14 height=6 fill="#3d9be9" /></g>'
  });
  [[360,305],[160,262],[620,322]].forEach(function(q){
    c=ND[near(q[0],q[1],'b')];
    o+='<g data-k=pu><circle cx='+c.x.toFixed(1)+' cy='+c.y.toFixed(1)+' r=9 fill="#ffd166" stroke="#243" stroke-width=2 /><path d="M'+(c.x-5).toFixed(1)+' '+c.y.toFixed(1)+'H'+(c.x+5).toFixed(1)+'M'+c.x.toFixed(1)+' '+(c.y-5).toFixed(1)+'V'+(c.y+5).toFixed(1)+'" stroke="#243" stroke-width=2 /></g>'
  });
  [[330,330],[110,290],[690,318],[520,310]].forEach(function(q){
    c=ND[near(q[0],q[1])];
    o+='<g data-k=sp><path d="M'+c.x.toFixed(1)+' '+c.y.toFixed(1)+'V'+ry(c.x).toFixed(1)+'" stroke="#7a4a1e" stroke-width=4 /><rect x='+(c.x-5).toFixed(1)+' y='+(c.y-5).toFixed(1)+' width=10 height=10 fill="#e63946" stroke="#243" stroke-width=2 /></g>'
  });
  o+='<g data-k=wo><path d="M610 354H674" stroke="#666" stroke-width=3 /><path d="M674 364V393" stroke="#2f6fa5" stroke-width=6 /><rect x=586 y=340 width=24 height=18 fill="#f2e2c4" stroke="#243" stroke-width=2 /><polygon points="582,340 598,328 614,340" fill="#4a6fa5" stroke="#243" stroke-width=2 /><path d="M620 354v5a10 5 0 0 0 20 0v-5Z" fill="#90a4ae" stroke="#243" stroke-width=1.5 /><ellipse cx=630 cy=354 rx=10 ry=5 fill="#8fd3e8" stroke="#243" stroke-width=1.5 /><path d="M642 354v5a10 5 0 0 0 20 0v-5Z" fill="#90a4ae" stroke="#243" stroke-width=1.5 /><ellipse cx=652 cy=354 rx=10 ry=5 fill="#8fd3e8" stroke="#243" stroke-width=1.5 /><path d="M664 354v5a10 5 0 0 0 20 0v-5Z" fill="#90a4ae" stroke="#243" stroke-width=1.5 /><ellipse cx=674 cy=354 rx=10 ry=5 fill="#8fd3e8" stroke="#243" stroke-width=1.5 /><text class=wl x=668 y=381 font-size=11 text-anchor=end fill="#243">water cleaning works</text><text class=ws x=668 y=383 font-size=11 text-anchor=end fill="#243">works</text></g>';
  /* the flush of job 5 is drawn into the empty group nwr, on top of everything */
  $('nw').innerHTML=o+'<g id=nwr></g>';
  var km=Math.round((n-1)*.1);
  $('nws').innerHTML='This pretend town: <b>'+(n-1)+' pipes</b>, '+(n-1)+' manholes, about '+km+' km of pipe, 3 tanks, 3 pump stations, 4 spill doors and 1 outfall. All pretend.'
}
var NWT={tr:'Trunk sewer. The big main pipe down the valley to the works. Every branch joins it, so it is the fattest pipe.',br:'Branch sewers. Small pipes from the streets join the trunk like branches on a tree. White arrows point downhill.',tk:'Storage tanks. Big hidden buckets on the trunk. In a storm they hold the extra water until the pipes have room.',pu:'Pump stations. In a low spot the water cannot run downhill, so a pump lifts it back up into the pipes.',sp:'Spill doors. When the pipes are full, a door opens and water spills into the river. A modeller tries to stop this.',wo:'Works and outfall. The trunk ends here. The water is cleaned. Then it leaves by the outfall pipe into the river.'},NSEL='',
/* job 5: a tap anywhere on the map flushes a toilet at the nearest manhole. NWO the opening words, NWM the longest ride in town in pipes,
   NWB 1 while a flush rides, NWI counts the rides and the times the job opened (a ride from before stops) */
NWO='Tap anywhere on the map to flush a toilet there.',NWM=0,NWB=0,NWI=0;
/* a part button in "What is everything?": its parts stay bright on the map, the rest fades, and the line under the map says what they are. The same button again puts all back. A picked part takes the last flush off the map */
function nwPick(k){
  if(NWB)return;
  NSEL=NSEL==k?'':k;
  $('nwr').innerHTML='';
  $('nw').classList.toggle('hl',!!NSEL);
  Array.prototype.forEach.call(document.querySelectorAll('#nw [data-k],#nwl [data-k]'),function(e){
    e.classList.toggle('sel',e.getAttribute('data-k')==NSEL)
  });
  $('nwe').textContent=NSEL?NWT[NSEL]:NWO
}
[['tr','Trunk sewer'],['br','Branch sewers'],['tk','Storage tanks'],['pu','Pump stations'],['sp','Spill doors'],['wo','Works and outfall']].forEach(function(a){
  var b=document.createElement('button');
  b.textContent=a[1];
  b.setAttribute('data-k',a[0]);
  b.onclick=function(){
    nwPick(a[0])
  };
  $('nwl').appendChild(b)
});
nwBuild();
ND.forEach(function(n,i){
  var c=0;
  for(;i>0;i=ND[i].p)c++;
  NWM=Math.max(NWM,c)
});
/* the map as the job opens: no flush, no part picked, the opening words */
function nwNew(){
  NWI++;
  NWB=0;
  if(NSEL)nwPick(NSEL);
  $('nw').classList.remove('on');
  $('nwr').innerHTML='';
  $('nwe').textContent=NWO
}
/* a flush from manhole i: an orange line along the pipes down to the works, and an orange dot that rides it, one pipe every 90 ms with a tick, while the line under the map counts the pipes.
   Taps wait until it has arrived. The first flush that arrives wins star 14, a ride of 15 pipes or more wins star 15. g is the goal on show when it starts: a shorter ride is a miss for goal 15 only.
   When both stars are won by one flush, both lessons show */
function nwFlush(i){
  if(NWB||!(i>0))return;
  var P=[],id=++NWI,g=cur(5),k=0,n,d;
  for(;i>=0;i=ND[i].p)P.push([ND[i].x.toFixed(0),ND[i].y.toFixed(0)]);
  n=P.length-1;
  d=' d="M'+P.join('L')+'" fill=none stroke-linecap=round stroke-linejoin=round stroke';
  act();
  if(NSEL)nwPick(NSEL);
  NWB=1;
  sfx('flush');
  $('nw').classList.add('on');
  $('nwe').textContent='Whoosh!';
  $('nwr').innerHTML='<path'+d+'="#243" stroke-width=10 /><path id=nwp'+d+'="#ff9f1c" stroke-width=6 /><circle id=nwd r=10 fill="#ff9f1c" stroke="#243" stroke-width=3 style="transform:translate('+P[0][0]+'px,'+P[0][1]+'px)" />';
  later(function step(){
    if(id!=NWI)return;
    if(JOB!=5)return nwNew();
    if(k<n){
      k++;
      $('nwd').style.transform='translate('+P[k][0]+'px,'+P[k][1]+'px)';
      sfx('tick');
      $('nwe').textContent='Whoosh! '+k+(k>1?' pipes':' pipe')+'...';
      return later(step,90)
    }
    NWB=0;
    $('nw').classList.remove('on');
    $('nwe').innerHTML=n==NWM?'<b>'+n+' pipes!</b> That is the longest ride in town.':'Your flush went through <b>'+n+(n>1?' pipes':' pipe')+'</b> to the works.';
    k=stars();
    star(13);
    if(n>14)star(14);
    if(stars()>k+1)$('fo5').innerHTML='★ '+GO[13][2]+'<br>★ '+GO[14][2];
    if(g==14&&!GOT[14])miss();
    bar()
  },90)
}
/* where the finger landed, in the units of the picture: the nearest manhole flushes */
$('nw').onclick=function(e){
  var r=this.getBoundingClientRect(),b=parseFloat(getComputedStyle(this).borderLeftWidth)||0;
  nwFlush(near((e.clientX-r.left-b)*700/(r.width-2*b),(e.clientY-r.top-b)*420/(r.height-2*b)))
};
EN[5]=nwNew;
