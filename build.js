#!/usr/bin/env node
/* Puts the whole game into one file: dads-job.html. Run it after each change in src/. */
const fs = require('fs'),
  path = require('path'),
  src = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const files = ['rules', 'words', 'sound', 'gl', 'paint', 'actors', 'app', 'job1', 'job2', 'job34', 'job5', 'finish'];
const js = files
  .filter(f => fs.existsSync(path.join(__dirname, 'src', f + '.js')))
  .map(f => '/* ' + f + ' */\n' + src(f + '.js'))
  .join('\n');
if (/<\/script/i.test(js)) throw new Error('a script holds a closing script tag');
const page = src('index.html').replace('<!--scripts-->', () => '<script>\n' + js + '\nApp.start();\n</script>');
fs.writeFileSync(path.join(__dirname, 'dads-job.html'), page);
/* node build.js --page FILE: the same page for a host that shows it on its own, without the tags for the tab icon and the shared link */
const at = process.argv.indexOf('--page');
if (at > 0) {
  const search =
    '</title><meta name="claude:search" content="A phone game for children about a sewer modeller. Squeeze a cloud to make rain, watch the water fill pipes and a tank, draw a copy of the pipes in light, test storms, pick fixes with coins and flush a duck through a whole town. Fifteen stars. All pretend.">';
  fs.writeFileSync(
    process.argv[at + 1],
    page.replace(/<meta (property|name="twitter)[^>]*>|<link [^>]*>/g, '').replace('</title>', search)
  );
}
console.log('dads-job.html', Math.round(page.length / 1024) + ' KB');
