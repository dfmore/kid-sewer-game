/* job2-build.js: job 2, build the copy (stars 4 to 6). The real place on top, the computer copy under it.
   Owns: BL bi bsel bfr BD BO BZ BW BI BT btap() bn() bok() bcnt() bdraw() bload() and the rest of the job.
   Wires: taps on both pictures, Test the copy. Sets EN[2] and PU[2].
   tools/bake.js runs the drawing code of this file: keep its section comment that begins 'job 2, build the computer copy' and the line that begins 'function bload'. */
/* job 2, build the computer copy: the real place on top and the copy under it. One star for each of three levels.
   build levels: c caption, n nodes [column,row,kind] (h house manhole, t tank, w works), l links [from,to,'p' when it is the pump], lid: lids start shut, pre: links already in the copy */
var BL=[{c:'The real street: Drip Road',lid:1,n:[[0,0,'h'],[1,0,'h'],[2,0,'h'],[3,0,'h'],[4,0,'w']],l:[[0,1],[1,2],[2,3],[3,4]]},
  {c:'The real town: Puddlewick',n:[[0,0,'h'],[1,0,'h'],[2,0,'h'],[3,0,'t'],[4,0,'w'],[1,1,'h'],[2,1,'h']],l:[[0,1],[1,2],[2,3],[3,4,'p'],[5,6],[6,2]]},
  {c:'The real town',pre:[0,2,3,4,5,6,7],n:[[0,0,'h'],[1,0,'h'],[2,0,'h'],[0,1,'h'],[1,1,'h'],[2,1,'h'],[3,1,'t'],[4,1,'w'],[1,2,'h'],[2,2,'h']],l:[[0,1],[1,2],[2,5],[3,4],[4,5],[5,6],[6,7,'p'],[8,9],[9,5]]}],
/* bi the level, bsel the lit dot (-1 none), bfr 1 when the lit dot was picked on purpose, BD the links made, BO the lids open, BZ the two dots of a wrong pair while its red line shows,
   BW not 0 while the water of a finished copy runs (the number of that run, from the counter BI), BT 1 once the copy of level 3 was tested: from then on its house dots show their colours */
bi=0,bsel=-1,bfr=0,BD={},BO={},BZ=0,BW=0,BI=0,BT=0;
/* a tap on dot i. A pipe between the lit dot and this one is made ('link', or 'move' when it was made before). No pipe there: the light moves on, and it is a wrong pair ('buzz')
   only when the lit dot was picked on purpose and this dot is right next to it. So a child who taps pairs and a child who taps along a chain both finish, with no unfair buzz */
function btap(i){
  var L=BL[bi],k,h=-1;
  if(bsel<0){
    bsel=i;
    bfr=1;
    return 'sel'
  }
  if(bsel==i)return 'sel';
  for(k=0;k<L.l.length;k++)if(L.l[k][0]==bsel&&L.l[k][1]==i||L.l[k][1]==bsel&&L.l[k][0]==i)h=k;
  if(h>=0){
    k=BD[h]?'move':'link';
    BD[h]=1;
    bsel=i;
    bfr=0;
    return k
  }
  k=bfr&&Math.abs(L.n[bsel][0]-L.n[i][0])+Math.abs(L.n[bsel][1]-L.n[i][1])==1?'buzz':'move';
  bsel=i;
  bfr=1;
  return k
}
/* bn: how many links are made. bok(i,m): does the water of node i run down to the tank through the links m (0: through every pipe of the real place)? Each node has one way down.
   bcnt(m): how many houses send their water to the tank */
function bn(){
  var n=0,k;
  for(k in BD)n++;
  return n
}
function bok(i,m){
  var L=BL[bi],g=0,k;
  while(L.n[i][2]!='t'&&g++<20){
    for(k=0;k<L.l.length&&!(L.l[k][0]==i&&(!m||m[k]));k++);
    if(k==L.l.length)return 0;
    i=L.l[k][1]
  }
  return L.n[i][2]=='t'?1:0
}
function bcnt(m){
  var L=BL[bi],n=0,i;
  for(i=0;i<L.n.length;i++)if(L.n[i][2]=='h'&&bok(i,m))n++;
  return n
}
/* the two pictures: node [c,r] sits at x=35+60c, y=34+50r in both, so each dot is straight under its manhole. It only builds strings, because tools/bake.js runs it outside a browser.
   a says what is new, so that it moves once: 1 the lid of manhole v was opened, 2 the pipe from dot v to dot w was made, 3 a test coloured the dots. The tap zones (class tz) go on top */
function bdraw(a,v,w){
  var L=BL[bi],H=66,T=' font-size=12 text-anchor=middle fill="',rd='',rp='',rn='',rz='',cl='',cn='',cz='',i,k,p,q,x,y,u,z,d,g,on;
  for(i=0;i<L.n.length;i++)H=Math.max(H,50*L.n[i][1]+66);
  for(k=0;k<L.l.length;k++){
    p=L.l[k][0];
    q=L.l[k][1];
    x=35+60*L.n[p][0];
    y=34+50*L.n[p][1];
    u=35+60*L.n[q][0];
    z=34+50*L.n[q][1];
    d='M'+x+' '+y+'L'+u+' '+z;
    g=a==2&&(p==v&&q==w||q==v&&p==w);
    /* the street: a pale road, and in it the brown pipe (id bp and its number) once the lid of its manhole is open. A pump sits in the middle of its pipe */
    rd+='<path d="'+d+'" stroke="#e4dcc6" stroke-width=14 stroke-linecap=round />';
    if(!L.lid||BO[p]){
      rp+='<path id=bp'+k+(a==1&&v==p?' class=bg':'')+' d="'+d+'" stroke="#7a4a1e" stroke-width=6 />'+(BW?'<path class=bf d="'+d+'" stroke="#f0d9b5" stroke-width=3 />':'');
      if(L.l[k][2])rn+='<circle cx='+(x+u)/2+' cy='+(y+z)/2+' r=9 fill="#ffd166" stroke="#243" stroke-width=2 /><path d="M'+((x+u)/2-5)+' '+(y+z)/2+'h10m-5 -5v10" stroke="#243" stroke-width=2 /><text x='+(x+u)/2+' y='+((y+z)/2-14)+T+'#243">pump</text>'
    }
    /* the copy: a light blue line (id bj and its number) for each link that is made. A new one grows from the dot that was lit to the dot that was tapped */
    if(BD[k]){
      cl+='<path id=bj'+k+(g?' class=bg':'')+' d="'+(g&&q==v?'M'+u+' '+z+'L'+x+' '+y:d)+'" stroke="#6cf" stroke-width=5 stroke-linecap=round />'+(BW?'<path class=bf d="'+d+'" stroke="#0b2545" stroke-width=6 />':'');
      if(L.l[k][2])cn+='<text x='+(x+u)/2+' y='+((y+z)/2-10)+T+'#cfe6ff">pump</text>'
    }
  }
  if(BZ){
    p=L.n[BZ[0]];
    q=L.n[BZ[1]];
    cl+='<path id=bzl d="M'+(35+60*p[0])+' '+(34+50*p[1])+'L'+(35+60*q[0])+' '+(34+50*q[1])+'" stroke="#ff5a5f" stroke-width=4 stroke-dasharray="5 5" />'
  }
  for(i=0;i<L.n.length;i++){
    x=35+60*L.n[i][0];
    y=34+50*L.n[i][1];
    k=L.n[i][2];
    on=!L.lid||k!='h'||BO[i];
    /* the street: a house beside its manhole, a tank, the round works. Where lids start shut, a lid (id bo and the number of its manhole) covers the manhole and takes the tap; once open it lies beside the hole */
    if(k=='h'){
      rn+='<rect x='+(x-26)+' y='+(y-21)+' width=16 height=12 fill="#ffb4a2" stroke="#243" stroke-width=2 /><path d="M'+(x-29)+' '+(y-21)+'L'+(x-18)+' '+(y-30)+'L'+(x-7)+' '+(y-21)+'Z" fill="#c1121f" stroke="#243" stroke-width=2 stroke-linejoin=round />';
      if(!L.lid)rn+='<circle cx='+x+' cy='+y+' r=5 fill="#555" stroke="#243" stroke-width=2 />';
      else{
        u=on?13:0;
        rn+=(on?'<circle cx='+x+' cy='+y+' r=7 fill="#243" />':'')+'<g id=bo'+i+(a==1&&v==i?' class=bs':'')+'><circle cx='+(x+u)+' cy='+(y+u)+' r='+(on?9:11)+' fill="#8d969e" stroke="#243" stroke-width=2.5 /><path d="M'+(x+u-5)+' '+(y+u-2.5)+'h10m-10 5h10m-7.5 -7.5v10m5 -10v10" stroke="#243" stroke-width=1.5 /></g>';
        if(!on)rz+='<circle class=tz data-l='+i+' cx='+x+' cy='+y+' r=23 fill="#fff" fill-opacity=0 />'
      }
    }
    if(k=='t')rn+='<rect x='+(x-9)+' y='+(y-8)+' width=18 height=16 fill="#eef7ff" stroke="#243" stroke-width=2 /><rect x='+(x-7)+' y='+y+' width=14 height=6 fill="#3d9be9" /><text x='+x+' y='+(y+24)+T+'#243">tank</text>';
    if(k=='w')rn+='<circle cx='+x+' cy='+y+' r=12 fill="#cfd8dc" stroke="#243" stroke-width=2 /><circle cx='+x+' cy='+y+' r=8 fill="#8fd3e8" /><text x='+x+' y='+(y+26)+T+'#243">works</text>';
    /* the copy: a white dot (id bd and its number) for each manhole whose lid is open; the tank is a square and the works a ring. Once the copy was tested a house dot is green when its water reaches the tank, and red with a cross when it is cut off. The colours follow the copy when a pipe is added */
    if(k=='h'&&on){
      g=BT?bok(i,BD)?1:2:0;
      cn+='<circle id=bd'+i+(a==1&&v==i||a==3?' class=bp':'')+' cx='+x+' cy='+y+' r='+(g?8:6)+' fill="'+['#fff','#5fbf7a','#e63946'][g]+'"'+(g?' stroke="#fff" stroke-width=2':'')+' />'+(g>1?'<path'+(a==3?' class=bp':'')+' d="M'+(x-3)+' '+(y-3)+'l6 6m0 -6l-6 6" stroke="#fff" stroke-width=2 />':'')
    }
    if(k=='t')cn+='<rect id=bd'+i+' x='+(x-7)+' y='+(y-7)+' width=14 height=14 rx=2 fill="#fff" /><text x='+x+' y='+(y+24)+T+'#cfe6ff">tank</text>';
    if(k=='w')cn+='<circle id=bd'+i+' cx='+x+' cy='+y+' r=6 fill="#0b2545" stroke="#fff" stroke-width=4 /><text x='+x+' y='+(y+26)+T+'#cfe6ff">works</text>';
    if(bsel==i)cn+='<circle id=bsr cx='+x+' cy='+y+' r=13 fill=none stroke="#ff9f1c" stroke-width=4 />';
    if(on)cz+='<circle class=tz data-i='+i+' cx='+x+' cy='+y+' r=23 fill="#fff" fill-opacity=0 />'
  }
  $('br').setAttribute('viewBox','0 0 310 '+H);
  $('bc').setAttribute('viewBox','0 0 310 '+H);
  $('br').innerHTML='<rect width=310 height='+H+' fill="#bfe6a8"/><g fill=none>'+rd+rp+'</g>'+rn+rz;
  $('bc').innerHTML='<rect width=310 height='+H+' fill="#0b2545"/><g fill=none>'+cl+'</g>'+cn+cz
}
/* load level bi: nothing lit, every lid shut, only the links the level starts with, the opening words */
function bload(){
  var L=BL[bi];
  bsel=-1;
  bfr=0;
  BD={};
  BO={};
  BZ=BW=BT=0;
  (L.pre||[]).forEach(function(k){
    BD[k]=1
  });
  $('bcap').textContent=L.c;
  $('btest').hidden=bi<2;
  $('bms').textContent=L.lid?'Lids open: 0 of '+(L.n.length-1)+'.':bi<2?'Pipes copied: 0 of '+L.l.length+'.':'Is the copy the same as the real town?';
  bdraw()
}
/* a tap on a shut lid: it slides aside with a note, the pipe that leaves its manhole shows in the street, and its dot pops up in the copy. When every lid is open the bar says to join the dots */
$('br').onclick=function(e){
  var z=e.target.closest('.tz'),m=BL[bi].n.length-1,n=0,i,k;
  if(!z)return;
  i=+z.getAttribute('data-l');
  act();
  BO[i]=1;
  sfx('step');
  for(k in BO)n++;
  $('bms').textContent=n<2?'Clank! Under each lid is a manhole: a way down to the pipes.':'Lids open: '+n+' of '+m+'.'+(n<m?'':' Every manhole is now a dot in the copy.');
  if(n==m)PH=1;
  bdraw(1,i);
  bar()
};
/* a tap on a dot of the copy. A pipe that is right plays the next note up; a wrong pair shows a red dashed line for half a second and counts as a miss.
   When every pipe is copied nothing stays lit and the dots take no more taps. On levels 1 and 2 that wins the star, and the water runs in both pictures for 4 seconds, then the pictures rest */
$('bc').onclick=function(e){
  var z=e.target.closest('.tz'),N=BL[bi].l.length,i,a,r,f,id;
  if(!z||bn()==N)return;
  act();
  i=+z.getAttribute('data-i');
  a=bsel;
  r=btap(i);
  f=r=='link'&&bn()==N;
  if(r=='link'){
    sfx('step');
    $('bms').innerHTML=f&&bi<2?'<b class=ok>The copy matches!</b>':'Pipes copied: '+bn()+' of '+N+'.'
  }
  else if(r=='buzz'){
    id=BZ=[a,i];
    sfx('bad');
    $('bms').innerHTML='<b class=no>No pipe between those two.</b> Look at the real '+(bi?'town':'street')+'.';
    miss()
  }
  else sfx('tick');
  if(f){
    bsel=-1;
    if(bi<2){
      id=BW=++BI;
      star(3+bi)
    }
  }
  bdraw(r=='link'?2:0,a,i);
  bar();
  if(r=='buzz')later(function(){
    if(BZ==id){
      BZ=0;
      bdraw()
    }
  },500);
  if(f&&bi<2)later(function(){
    if(BW==id){
      BW=0;
      bdraw()
    }
  },4000)
};
/* the test of level 3: count the houses whose water reaches the tank, in the real town and in the copy, and colour the house dots of the copy. The same number wins the star, and the water runs */
$('btest').onclick=function(){
  var n=bcnt(BD),m=bcnt(0),id=0;
  act();
  BT=1;
  if(n==m){
    sfx('dry');
    $('bms').innerHTML='Real town: '+m+' houses. Copy: '+n+'. <b class=ok>The same!</b> Now my dad can trust his copy.';
    id=BW=++BI;
    star(5)
  }
  else{
    sfx('bad');
    $('bms').innerHTML='Real town: water from '+m+' houses reaches the tank. Copy: '+n+'. <b class=no>Not the same!</b>';
    PH=1;
    miss()
  }
  bdraw(3);
  bar();
  if(id)later(function(){
    if(BW==id){
      BW=0;
      bdraw()
    }
  },4000)
};
/* job 2 opens the level of its first goal not won (level 3 again when all are won) */
EN[2]=function(){
  var k=cur(2);
  bi=k<0?2:k-3;
  STEP=0;
  bload()
};
/* the pulse: the Test button of level 3 before the first test, and again when every pipe is copied */
PU[2]=function(){
  return bi>1&&(!BT||bn()==BL[bi].l.length)?'btest':''
};
bload();
