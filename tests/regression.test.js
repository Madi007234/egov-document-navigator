import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {makeServer} from '../src/server.js'
import {documents} from '../src/agents/documents.js'
const rule = {name:'Proof',filename:'proof.pdf',extensions:['.PDF'],maxBytes:100}
const input = (files,requirements=[rule])=>({service:'Example service',files,requirements})

test('same-name candidates can satisfy a size cap regardless of file ordering',()=>{
 const files=[{name:'PROOF.pdf',sizeBytes:101},'proof.pdf',{name:'proof.pdf',sizeBytes:100}]
 for(const ordered of [files,[...files].reverse()]){
  const report=documents(input(ordered))
  assert.equal(report.metrics.Matched,1)
  assert.equal(report.findings[0].status,'ready')
  assert.equal('action' in report.findings[0],false)
 }
})
test('zero-byte metadata is treated as known size, not missing metadata',()=>{
 assert.equal(documents(input([{name:'proof.pdf',sizeBytes:0}])).findings[0].status,'ready')
})
test('zero-byte caps and malformed extension rules get validation errors',()=>{
 for(const change of [{maxBytes:0},{extensions:[]},{extensions:['pdf/png']}]){
  assert.throws(()=>documents(input(['proof.pdf'],[{...rule,...change}])))
 }
})
test('a name without an extension requires review under an extension rule',()=>{
 const r=documents(input(['proof'],[{...rule,filename:'proof'}]))
 assert.equal(r.findings[0].status,'review')
 assert.match(r.findings[0].action,/allowed extensions: pdf/)
})
test('only the approved eGov origin is included in report details',()=>{
 for(const [source,shown] of [['https://egov.kz/service',true],['https://egov.kz.example/service',false],['http://egov.kz/service',false]]){
  const f=documents(input(['proof.pdf'],[{...rule,source}])).findings[0]
  assert.equal(f.detail.includes(source),shown)
 }
})
test('HTTP report retains distinct remediation actions for missing and oversized files',async()=>{
 const server=makeServer({model:false}).listen(0,'127.0.0.1')
 try{
  await once(server,'listening')
  const r=await fetch('http://127.0.0.1:'+server.address().port+'/api/run/documents',{
   method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({input:input([{name:'proof.pdf',sizeBytes:101}],[rule,{name:'Form',filename:'form.pdf'}])})
  })
  assert.equal(r.status,200)
  const out=await r.json()
  assert.deepEqual(out.metrics,{Required:2,Matched:0})
  assert.deepEqual(out.findings.map(f=>[f.status,f.action]),[['review','Use a file no larger than 100 bytes.'],['missing','Add the expected file.']])
 }finally{await new Promise(resolve=>server.close(resolve))}
})
