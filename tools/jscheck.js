// Two checks of the game's script files. Plain Node, no packages.
//
// node tools/jscheck.js same OLD NEW
//   Proves that NEW is OLD with only whitespace changed: the same tokens in the same order
//   (names, numbers, strings, comments, operators). It also fails when a new line break lands
//   where JavaScript would read it differently: right after return, throw, break or continue,
//   or right before ++ or --. Anywhere else a line break between two tokens changes nothing.
//   Use it after reformatting a file: save the old file, reformat, then run this.
//
// node tools/jscheck.js names
//   Fails when two script files of the page declare the same top-level name (var or function).
//   All the files share one global scope, so a second declaration would silently replace the first.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OPS = ['>>>=', '===', '!==', '>>>', '<<=', '>>=', '**=', '&&', '||', '==', '!=', '<=', '>=', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<', '>>', '**'];

// Split source into tokens. Each token: {t: text, nl: a line break came before it, sp: any space came before it}.
function lex(s) {
  const out = []; let i = 0, nl = false, sp = false;
  const prevSig = function () { return out.length ? out[out.length - 1].t : ''; };
  const regexOK = function () { const p = prevSig(); return p === '' || /^(return|typeof|instanceof|in|of|new|delete|void|throw|case|do|else)$/.test(p) || (/^[^\w$)\]}'"]/.test(p) && !/^\/\*|^\/\//.test(p)); };
  while (i < s.length) {
    const c = s[i];
    if (c === '\n') { nl = true; i++; continue; }
    if (/\s/.test(c)) { sp = true; i++; continue; }
    let j = i;
    if (s.startsWith('//', i)) { j = s.indexOf('\n', i); if (j < 0) j = s.length; }
    else if (s.startsWith('/*', i)) { j = s.indexOf('*/', i + 2); if (j < 0) throw new Error('open comment at ' + i); j += 2; }
    else if (c === '"' || c === "'" || c === '`') { j = i + 1; while (j < s.length && s[j] !== c) { if (s[j] === '\\') j++; if (s[j] === '\n' && c !== '`') throw new Error('line break in a string at ' + i); j++; } j++; }
    else if (c === '/' && regexOK()) { j = i + 1; let cls = false; while (j < s.length && (cls || s[j] !== '/')) { if (s[j] === '\\') j++; else if (s[j] === '[') cls = true; else if (s[j] === ']') cls = false; if (s[j] === '\n') throw new Error('line break in a regex at ' + i); j++; } j++; while (/[a-z]/.test(s[j] || '')) j++; }
    else if (/[\w$]/.test(c)) { while (j < s.length && /[\w$.]/.test(s[j]) && !(s[j] === '.' && !/^\d/.test(s.slice(i, j)))) j++; if (j === i) j++; }
    else { const op = OPS.find(function (o) { return s.startsWith(o, i); }); j = i + (op ? op.length : 1); }
    out.push({ t: s.slice(i, j), nl: nl, sp: sp || nl }); nl = sp = false; i = j;
  }
  return out;
}

function same(a, b) {
  const A = lex(fs.readFileSync(a, 'utf8')), B = lex(fs.readFileSync(b, 'utf8')), bad = [];
  for (let k = 0; k < Math.max(A.length, B.length); k++) {
    if (!A[k] || !B[k] || A[k].t !== B[k].t) { bad.push('token ' + k + ' differs: "' + (A[k] || {}).t + '" and "' + (B[k] || {}).t + '"'); break; }
    if (B[k].nl && !A[k].nl) {
      const p = B[k - 1] ? B[k - 1].t : '', t = B[k].t;
      if (/^(return|throw|break|continue)$/.test(p) || /^(\+\+|--)$/.test(t)) bad.push('a new line break before token ' + k + ' ("' + p + '" then "' + t + '") can change the meaning');
    }
  }
  if (bad.length) { console.log('NOT SAME: ' + a + ' and ' + b + '\n  ' + bad.join('\n  ')); process.exit(1); }
  console.log('same tokens: ' + a + ' and ' + b + ' (' + A.length + ' tokens)');
}

// the script files the page loads, in order, read from its <script src> tags
function pageScripts() {
  const h = fs.readFileSync(path.join(ROOT, 'dads-job.html'), 'utf8'), r = /<script src="([^"]+)"/g, f = []; let m;
  while ((m = r.exec(h))) f.push(m[1]);
  return f;
}

// top-level names: var and function declarations at brace depth 0 (the inline script of the page counts as one file)
function names() {
  const h = fs.readFileSync(path.join(ROOT, 'dads-job.html'), 'utf8');
  const files = [['dads-job.html (inline)', (h.match(/<script>([\s\S]*?)<\/script>/g) || []).join('\n').replace(/<\/?script>/g, '')]]
    .concat(pageScripts().map(function (f) { return [f, fs.readFileSync(path.join(ROOT, f), 'utf8')]; }));
  const seen = {}, bad = [];
  files.forEach(function (f) {
    const T = lex(f[1]); let d = 0, inVar = false, pd = 0;
    for (let k = 0; k < T.length; k++) {
      const t = T[k].t;
      if (t === '{') d++; else if (t === '}') d--;
      else if (t === '(' || t === '[') pd++; else if (t === ')' || t === ']') pd--;
      if (d !== 0) continue;
      let n = null;
      if (t === 'function' && T[k + 1] && /^[\w$]+$/.test(T[k + 1].t)) n = T[k + 1].t;
      if (t === 'var') { inVar = true; pd = 0; n = T[k + 1].t; }
      else if (inVar && t === ',' && pd === 0) n = T[k + 1].t;
      else if (inVar && t === ';') inVar = false;
      if (n) { if (seen[n] && seen[n] !== f[0]) bad.push(n + ' is declared in ' + seen[n] + ' and in ' + f[0]); seen[n] = seen[n] || f[0]; }
    }
  });
  if (bad.length) { console.log('NAMES CLASH:\n  ' + bad.join('\n  ')); process.exit(1); }
  console.log('top-level names: ' + Object.keys(seen).length + ', each declared in one file only (' + files.length + ' files)');
}

module.exports = { lex: lex };
const cmd = process.argv[2];
if (require.main !== module) { /* used as a library */ }
else if (cmd === 'same') same(process.argv[3], process.argv[4]);
else if (cmd === 'names') names();
else { console.log('usage: node tools/jscheck.js same OLD NEW | names'); process.exit(2); }
