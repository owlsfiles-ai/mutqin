const fs=require('fs');const css=fs.readFileSync(__dirname+'/app/style.css','utf8');
const js=fs.readFileSync(__dirname+'/app/app.js','utf8');
const html=fs.readFileSync(__dirname+'/app/index.html','utf8');
const checks=[
 ['hud 4 pills',(html.match(/hud-pill/g)||[]).length===4],
 ['search not sticky',css.includes('.searchbar{position:static')],
 ['book nav grid',css.includes('.book-nav{display:grid;grid-template-columns:1fr 1fr')],
 ['book jump grid',css.includes('.book-jump{display:grid')],
 ['sheet keyboard',css.includes('bottom:calc(8px + var(--kb))')&&js.includes('visualViewport')],
 ['sheet no x-overflow',css.includes('overflow-x:hidden')],
 ['toggle ellipsis',css.includes('.book-sheet-toggle{flex:1 1 auto;min-width:0;white-space:nowrap')],
 ['map zoom small top',css.includes('.map-wrap{padding-bottom:56px}')],
 ['label clamp',js.includes('parts[0]+wEst/2+6')],
 ['map tools grid',css.includes('.map-tools{display:grid;grid-template-columns:1fr 1fr')],
];
let bad=0;for(const[n,ok]of checks){console.log((ok?'PASS ':'FAIL ')+n);if(!ok)bad++}
process.exit(bad?1:0);
