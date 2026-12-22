const fs=require('fs'),assert=require('assert'), els={}
function el(id){return els[id]??={value:'',selectedIndex:0,parentElement:{},focus(){},setAttribute(){},toggleAttribute(){},querySelector(){return {} }}}
global.document={getElementById:el,querySelector:el,querySelectorAll:s=>s==='nav button'?[1,2,3].map(el):[]}
global.innerWidth=1000
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
for(let j=0;j<3;j++){
 show(j);$('run').onclick();assert(locked());$('sample').onclick();$('run').onclick();console.log(keys().length,res.value.slice(0,90));assert(!res.value.includes('undefined'));assert.equal(locked(),j===1)
 check.checked=true;check.onchange();assert(!locked());mode.selectedIndex=1;mode.onchange();assert(locked());$('run').onclick();assert(res.value.includes(samples[j].split(/\\r?\\n/)[0]));assert.equal(locked(),j===1)
 src.value='abc';src.oninput();assert(locked());$('run').onclick();assert(res.value.includes('abc')&&res.value.includes('[확인 필요:'));$('reset').onclick();assert(!src.value&&!res.value&&!check.checked)
}
clearTimeout(timer)
`)
