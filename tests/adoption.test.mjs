import test from 'node:test';
import assert from 'node:assert/strict';
import { start, transition as go, pets } from '../src/lib/adoption.mjs';

test('invalid actions do not skip the application or review', () => {
 const s=start();
 for(const action of ['submit','approve','reject','review','select']) assert.equal(go(s,action,-1),s);
 const a=go(s,'select',0);
 assert.equal(go(a,'submit',99),a);
 assert.deepEqual(go(a,'back'),s);
});
for (const [i,pet] of pets.entries()) {
 test(pet.name+' · single submission, approval and 7-day follow-up',()=>{
  const s=go(go(start(),'select',i),'submit',1);
  assert.equal(s.step,'pending');
  assert.equal(go(s,'submit',1),s);
  const review=go(s,'review');
  assert.deepEqual(go(review,'return'),s);
  const done=go(review,'approve',null,new Date(2026,11,28));
  assert.equal(done.applicant,1);
  assert.equal(done.pet,i);
  assert.equal(done.decision,'approved');
  assert.deepEqual(done.visit,new Date(2027,0,4));
  assert.equal(go(done,'approve'),done);
  assert.equal(go(done,'reject'),done);
  assert.deepEqual(go(done,'reset'),start());
 });
}
test('rejection creates no follow-up, reset clears all data',()=>{
 const s=go(go(go(go(start(),'select',0),'submit',0),'review'),'reject');
 assert.equal(s.decision,'rejected');
 assert.equal(s.visit,null);
 assert.deepEqual(go(s,'reset'),start());
});
