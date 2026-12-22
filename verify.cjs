const fs=require('fs'),assert=require('assert'), els={}
function el(id){return els[id]??={value:'',selectedIndex:0,parentElement:{},focus(){},setAttribute(){},setSelectionRange(){},append(){},replaceChildren(){},querySelector(){return {} }}}
global.document={getElementById:el,querySelector:el,querySelectorAll:s=>s==='nav button'?[1,2,3].map(el):[],createElement:()=>el(Symbol())}
global.confirm=()=>true
global.innerWidth=1000
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
for(let j=0;j<3;j++){
 show(j);$('run').onclick();assert(locked());$('sample').onclick();$('run').onclick();console.log(keys().length,res.value.slice(0,90));assert(!res.value.includes('undefined'));assert.equal(locked(),j===1)
 check.checked=true;check.onchange();assert(!locked());mode.selectedIndex=1;mode.onchange();assert(locked());$('run').onclick();assert(res.value.includes(samples[j].split(/\\r?\\n/)[0]));assert.equal(locked(),j===1)
 src.value='abc';src.oninput();assert(locked());$('run').onclick();assert(res.value.includes('abc')&&res.value.includes('[확인 필요:'));$('reset').onclick();assert(!src.value&&!res.value&&!check.checked)
}
// 개인정보 검사: AI용 결과는 가리기 전 잠김, 가린 뒤 풀림. 날짜는 계좌로 보지 않음
show(0);src.value='[검사 건 ID] CASE-1 연락 010-1234-5678, a.b@x.kr, 900101-1234567, 110-123-456789, 2026-12-22';src.oninput();mode.selectedIndex=1;mode.onchange();$('run').onclick()
assert.deepEqual(piiIn().filter(x=>x.where.startsWith('입력')).map(x=>x.type),['주민등록번호','전화번호','이메일','계좌번호']);assert(locked())
src.value=maskText(src.value);res.value=maskText(res.value);assert(!piiIn().length&&!locked()&&src.value.includes('2026-12-22'))
// 결과를 고친 뒤 입력이 바뀌어도 결과는 남고, 초기화는 되돌릴 수 있음
mode.selectedIndex=0;mode.onchange();$('run').onclick();assert(res.value.includes('작성일'));res.value+='\\n추가 메모';res.oninput();src.value+=' x';src.oninput();assert(stale&&res.value.includes('추가 메모'))
$('blank').onclick();assert(src.value.startsWith('[검사 건 ID] \\n')&&!res.value);$('run').onclick();assert(res.value.includes('[확인 필요: 검사 건 ID]'))
clearTimeout(timer)
`)
