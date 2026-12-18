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
