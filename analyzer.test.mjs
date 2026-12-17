import {test} from 'node:test';import assert from 'node:assert/strict';import {analyze,skillsIn} from './analyzer.mjs';
test('skills and gaps',()=>{const r=analyze('Python SQL','Python SQL Docker');assert.deepEqual(r.matched,['python','sql']);assert.deepEqual(r.missing,['docker']);assert.equal(r.coverage,66.7)});
test('identical',()=>assert.equal(analyze('Python SQL','Python SQL').score,100));
test('empty',()=>assert.throws(()=>analyze('','Python')));
test('boundary',()=>assert.deepEqual(skillsIn('JavaScript C++'),['javascript','c++']));
test('fallback',()=>assert.equal(analyze('gardening','gardening').score,100));
