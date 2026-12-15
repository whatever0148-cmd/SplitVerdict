import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const page=fs.readFileSync(new URL('index.html',import.meta.url),'utf8')
const scripts=[...page.matchAll(/<script>([^]*?)<\/script>/g)]
scripts.forEach(m=>new vm.Script(m[1]))
const audit=vm.runInNewContext(scripts[0][1]+';audit')
const csv=page.match(/<textarea[^>]*>([^]*?)<\/textarea>/)[1]
const r=audit(csv)
assert.equal(r.flip,true)
assert.equal(r.raw[0],.83)
assert.equal(r.raw[1],.43)
assert.ok(Math.abs(r.same[0]-.585)<1e-9&&Math.abs(r.same[1]-.6575)<1e-9)
assert.equal(audit(csv.replace('19,20','10,20')).flip,false)
assert.equal(audit(csv.replace('19,20','18,20')).flip,false)
for(const s of ['21,20','0,0','-1,20','3.4,20','1,2,3'])assert.throws(()=>audit(csv.replace('19,20',s)))
assert.throws(()=>audit(csv.replace('Complex','Routine')))
const {headline,counts,findings}=vm.runInNewContext(scripts[0][1]+';({headline,counts,findings})')
assert.match(headline(r,'raw'),/^A leads overall/)
assert.equal(headline(r,'same'),'B leads at the same mix.')
const header=csv.split('\n')[0]
const tie=audit(header+'\nEasy,9,10,18,20\nHard,2,20,1,10')
assert.equal(tie.sign,-1)
assert.equal(headline(tie,'same'),'The rates tie at the same mix.')
const quoted=audit('\ufeff'+csv.replaceAll('\n','\r\n').replace('Routine','"Fast, ""easy"""'))
assert.equal(quoted.rows[0].name,'Fast, "easy"')
assert.equal(counts(audit(counts(quoted))),counts(quoted))
for(const label of ['"unclosed','=SUM(1)','@test',''])assert.throws(()=>audit(csv.replace('Routine',label)))
const many=header+Array.from({length:100},(_,i)=>'\nCase '+i+',1000000,1000000,999999,1000000').join('')
assert.equal(audit(many).adjustedSign,1)
assert.throws(()=>audit(many+'\nMore,1,1,1,1'))
assert.match(findings(r,'Sample'),/B leads at the same mix. A 58.50%, B 65.75%/)

// Exercise the page handlers without a browser or external dependencies.
function element(){
 return {style:{},children:[],append(child){this.children.push(child)},replaceChildren(){this.children=[]},
 querySelector:element,setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}}
}
const nodes=Object.fromEntries([...page.matchAll(/ id="(\w+)"/g)].map(m=>[m[1],element()]))
nodes.data.value=csv
vm.runInNewContext(scripts.map(m=>m[1]).join('\n'),{document:{getElementById:id=>nodes[id],createElement:element}})
nodes.same.onclick()
assert.equal(nodes.title.textContent,headline(r,'same'))
assert.equal(nodes.same['aria-pressed'],'true')
assert.match(nodes.status.textContent,/65.75%/)
const load=file=>nodes.file.onchange({target:{files:[file]}})
await load({size:100001})
assert.equal(nodes.save.disabled,true)
await load({size:1,text:async()=>{throw Error()}})
assert.match(nodes.error.textContent,/Could not read/)
const slow=load({size:10,text:async()=>csv})
nodes.data.value='bad'
nodes.data.oninput()
await slow
assert.equal(nodes.data.value,'bad')
nodes.apply.onclick()
assert.equal(nodes.data['aria-invalid'],'true')
assert.equal(nodes.export.disabled,true)
await load({size:100,text:async()=>counts(quoted)})
assert.equal(nodes.export.disabled,false)
assert.equal(nodes.plot.children[1].children[0].textContent,'Fast, "easy"')
nodes.reset.onclick()
assert.equal(nodes.data.value,csv)
assert.equal(nodes.raw['aria-pressed'],'true')
console.log('Passed arithmetic, reversal, ties, CSV validation, round trips, reports and UI handlers.')
