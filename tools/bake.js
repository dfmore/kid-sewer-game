// Writes the static copies of the script-drawn pictures into dads-job.html, so the page still
// shows its pictures where scripts do not run. Usage: node tools/bake.js
// Run it after changing the drawing code of the town map (job 5: nwBuild), of the street
// picture of jobs 3 and 4 (ndraw) or of the two pictures of job 2 (bdraw), or the level data they draw.
// The street of jobs 3 and 4 is saved as level 0 (Drip Road), untested. The two pictures of job 2 are
// saved as level 2 (Puddlewick) with every pipe copied and nothing lit, together with their viewBox.
// The drawing code runs here with only $ and Math, so it must not use document, timers or sound.
// The drawing code is read from the job files in js/. It is cut out between two marker texts, so keep
// the comments '/* one pretend network', '/* one pipe line for jobs 3 and 4', '/* job 2, build the computer copy'
// and the lines 'var NWT=', 'function nload()', 'function bload()' as they are.
const fs=require('fs'),vm=require('vm'),path=require('path'),f=path.join(__dirname,'..','dads-job.html');
let h=fs.readFileSync(f,'utf8');
const src=['job2-build','job34-street','job5-town'].map(n=>fs.readFileSync(path.join(__dirname,'..','js',n+'.js'),'utf8')).join('\n');
function slice(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);if(i<0||j<0)throw new Error('marker '+a);return src.slice(i,j)}
function run(code,call){const out={};const $=id=>(out[id]=out[id]||{innerHTML:'',textContent:'',setAttribute(k,v){this[k]=v}});vm.runInNewContext(code+';'+call,{$,Math});return out}
function put(name,val){const a='<!--bake:'+name+'-->',b='<!--/bake:'+name+'-->',i=h.indexOf(a),j=h.indexOf(b);if(i<0||j<0)throw new Error('bake marker '+name);h=h.slice(0,i+a.length)+val+h.slice(j)}
function box(id,val){const re=new RegExp('(<svg id='+id+' viewBox=")[^"]*');if(!re.test(h)||!val)throw new Error('viewBox of '+id);h=h.replace(re,(m,a)=>a+val)}
const nw=run(slice('/* one pretend network','var NWT='),'nwBuild()');
const nt=run(slice('/* one pipe line for jobs 3 and 4','function nload()'),'li=0;PS=LV[0].ps.slice();TK=[0,0,0,0];ndraw(null)');
const bj=run(slice('/* job 2, build the computer copy','function bload()'),'bi=1;BD={};BL[1].l.forEach(function(l,k){BD[k]=1});bdraw()');
put('nw',nw.nw.innerHTML);put('nws',nw.nws.innerHTML);put('nt',nt.nt.innerHTML);
put('br',bj.br.innerHTML);put('bc',bj.bc.innerHTML);box('br',bj.br.viewBox);box('bc',bj.bc.viewBox);
fs.writeFileSync(f,h);console.log('baked',nw.nw.innerHTML.length,nt.nt.innerHTML.length,bj.br.innerHTML.length,bj.bc.innerHTML.length);
