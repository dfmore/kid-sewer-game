/* finish.js: the finish, with the fish, the row of 15 stars, the rank and the five lines.
   Owns: FJ FI frank() fhead(). Wires: the five lines, Get the missing stars, Play again. Sets EN[6]. */
/* the finish. FJ: what my dad does, one line for each job. A soft note for each star that lights, up the scale */
var FJ=['He gets to know a town\'s pipes, tanks and pumps.','He builds a computer copy, called a model, and checks it against the real town.','He tests storms on the copy to find floods before they happen.','He works out what each fix costs, and the town chooses.','He does all of that for whole towns.'],FI=0;
SFX.lit=function(i){
  tone(NOTE[i%5]*[.5,1,2][i/5|0],.12,{w:'triangle',v:.12})
};
/* the rank for n stars */
function frank(n){
  return n>14?'the Chief Modeller of Puddlewick':n>10?'a Flood Fixer':n>5?'a Pipe Tester':'a Puddle Spotter'
}
/* the heading and the bar of the finish for n stars: 6 or more did the job, fewer tried it */
function fhead(n){
  return n>5?'You did my dad\'s job!':'You tried my dad\'s job!'
}
/* a tap that is the second of a double tap (e.detail over 1) is ignored: it lands on the page that has just opened */
FJ.forEach(function(t,j){
  var b=document.createElement('button');
  b.onclick=function(e){
    if(e&&e.detail>1)return;
    go(j+1)
  };
  $('fl').appendChild(b)
});
/* the finish opens: a tune, 15 stars that light one by one for the stars won (FI counts the times it opened: an old row of stars stops), the rank, each job's own stars on its line */
EN[6]=function(){
  var n=stars(),id=++FI,s='',k=0,i;
  sfx('fin');
  for(i=0;i<15;i++)s+='<i>☆</i>';
  $('fs').innerHTML=s;
  document.querySelector('#j6 h2').textContent=fhead(n);
  $('fr').textContent='You are '+frank(n)+'! '+n+' of 15 stars.';
  $('fm').hidden=n>14;
  FJ.forEach(function(t,j){
    $('fl').children[j].innerHTML='<b>'+stars(j+1)+'</b><span>'+t+'</span>'
  });
  later(function lit(){
    if(id!=FI||JOB!=6||k>=n)return;
    i=$('fs').children[k];
    i.textContent='★';
    i.className='on';
    sfx('lit',k++);
    later(lit,120)
  },120)
};
/* Get the missing stars opens the job of the first goal not won. Play again starts the page afresh */
$('fm').onclick=function(){
  for(var i=0;GOT[i];)i++;
  go(GO[i][0])
};
$('fag').onclick=function(){
  scrollTo(0,0);
  location.reload()
};
