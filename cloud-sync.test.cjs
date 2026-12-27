const assert=require('node:assert/strict');
const {createCoordinator}=require('./dist/cloud-sync.js');
const clone=x=>JSON.parse(JSON.stringify(x)),blank=()=>({history:[],answers:{},marks:{},active:null,mastered:{},recent:{}});
const validate=s=>{if(!s||!Array.isArray(s.history)||!s.answers||!s.marks||!s.mastered)throw Error('invalid state');return clone(s)};
const db=new Map();let offline=false;
const repo={async get(id){if(offline)throw Error('offline');return clone(db.get(id)||null)},async write(id,rev,state){if(offline)throw Error('offline');const old=db.get(id);if((old?.revision||0)!==rev)return null;const row={revision:rev+1,state:clone(state)};db.set(id,row);return {revision:row.revision}}};
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),m}};
function createDevice(guest,storage=memory(),consent=true){
 let shown=clone(guest),status='';
 const core=createCoordinator({repo,storage,validate,blank,getGuest:()=>clone(guest),confirmMigration:()=>consent,onState:s=>shown=s,onStatus:s=>status=s});
 return {core,storage,shown:()=>shown,status:()=>status};
}
(async()=>{
 const guest=blank();guest.history=[{id:'exam-old'}];guest.answers.a={total:1};guest.marks.a=true;guest.active={id:'ongoing'};
 const pc=createDevice(guest);await pc.core.activate('user-a');
 assert.deepEqual(db.get('user-a').state,guest,'first login did not copy all guest data');assert.deepEqual(pc.shown(),guest);assert.equal(pc.status(),'synced');
 const phone=createDevice(blank());await phone.core.activate('user-a');assert.deepEqual(phone.shown(),guest,'phone did not receive history');
 const mobile=phone.shown();mobile.history.push({id:'mobile-new'});phone.core.save(mobile);await phone.core.sync();await pc.core.sync();assert.deepEqual(pc.shown(),mobile,'PC did not receive phone changes');
 const pending=clone(mobile);pending.history.push({id:'pc-new'});pc.core.save(pending);
 const competing=clone(mobile);competing.history.push({id:'phone-new'});phone.core.save(competing);await phone.core.sync();await pc.core.sync();
 assert.equal(pc.status(),'conflict');assert.deepEqual(pc.core.local,pending);assert.deepEqual(pc.core.conflict,competing);assert.deepEqual(db.get('user-a').state,competing);
 pc.core.resolution('cloud');assert.deepEqual(pc.shown(),competing);assert.deepEqual(pc.core.backup,pending,'local conflict backup lost');
 const pendingOffline=clone(competing);pendingOffline.history.push({id:'offline-new'});offline=true;pc.core.save(pendingOffline);await pc.core.sync();assert.equal(pc.status(),'error');pc.core.deactivate();const restored=createDevice(guest,pc.storage);await restored.core.activate('user-a');assert.deepEqual(restored.shown(),pendingOffline);offline=false;await restored.core.sync();assert.deepEqual(db.get('user-a').state,pendingOffline);
 const unrelated=createDevice(blank());await unrelated.core.activate('user-b');assert.deepEqual(unrelated.shown(),blank());assert.deepEqual(db.get('user-b').state,blank(),'account isolation failed');
 const declined=createDevice(guest,memory(),false);await declined.core.activate('user-c');assert.deepEqual(db.get('user-c').state,blank());assert.equal(guest.history.length,1,'guest was mutated');
 for(const device of [pc,phone,restored,unrelated,declined])device.core.deactivate();
 console.log('Cloud sync model: migration, phone/PC sync, revision conflict, backup, offline recovery, account isolation, declined migration PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
