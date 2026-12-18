import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,mkdtemp,writeFile,mkdir,symlink,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {run} from '../src/core/registry.js'
const examples=JSON.parse(await readFile(new URL('../examples/fixtures.json',import.meta.url),'utf8'))
test('document checklist distinguishes missing files and accepts case differences',()=>{
 assert.deepEqual(run('documents',{...examples.documents,files:['APPLICATION.PDF']}).findings.map(x=>x.status),['ready','missing','missing'])
})
test('metadata rules distinguish valid, unknown size, oversize and forbidden extensions',()=>{
 const r=(files,requirements)=>run('documents',{service:'Test',files,requirements})
 const req=[{name:'ID',filename:'id.pdf',extensions:['.PDF'],maxBytes:1024}]
 assert.equal(r([{name:'ID.PDF',sizeBytes:1024}],req).findings[0].status,'ready')
 assert.match(r(['id.pdf'],req).findings[0].action,/verify its size/)
 assert.match(r([{name:'id.pdf',sizeBytes:1025}],req).findings[0].action,/1024 bytes/)
 assert.match(r(['id.pdf'],[{...req[0],extensions:['png']}]).findings[0].action,/png/)
 assert.throws(()=>r([{name:'id.pdf',sizeBytes:-1}],req))
})
