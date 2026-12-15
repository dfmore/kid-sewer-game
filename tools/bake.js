// Writes the static copy of the JS-drawn maps into dads-job.html, so the page still
// shows its pictures where scripts do not run. Usage: node tools/bake.js
// Run it after changing the network (section 3) or pipe-line (section 2) drawing code.
const fs=require('fs'),vm=require('vm'),f=require('path').join(__dirname,'..','dads-job.html');
let h=fs.readFileSync(f,'utf8');
function slice(a,b){const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw new Error('marker '+a);return h.slice(i,j)}
function run(code,call){const out={};const $=id=>(out[id]=out[id]||{innerHTML:'',textContent:''});vm.runInNewContext(code+';'+call,{$,Math});return out}
function put(name,val){const a='<!--bake:'+name+'-->',b='<!--/bake:'+name+'-->',i=h.indexOf(a),j=h.indexOf(b);if(i<0||j<0)throw new Error('bake marker '+name);h=h.slice(0,i+a.length)+val+h.slice(j)}
const nw=run(slice('/* one pretend network','var NWT='),'nwBuild()');
const nt=run(slice('var NS=[3,3,4,3]','function nclear()'),'ndraw(null)');
put('nw',nw.nw.innerHTML);put('nws',nw.nws.innerHTML);put('nt',nt.nt.innerHTML);
fs.writeFileSync(f,h);console.log('baked',nw.nw.innerHTML.length,nt.nt.innerHTML.length);
