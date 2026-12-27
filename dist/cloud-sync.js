(function(root){
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x));
const hasProgress=s=>s.history.length||Object.keys(s.answers).length||Object.keys(s.marks).length||s.active||Object.keys(s.mastered).length;
function createCoordinator({repo,storage,validate,blank,getGuest,confirmMigration,onState,onStatus}){
 let uid=null,record=null,conflict=null,busy=false,epoch=0,timer=null;
 const key=id=>'testing-master-cloud-v1:'+id;
 const readCache=id=>{try{let r=JSON.parse(storage.getItem(key(id)));if(!r||!Number.isSafeInteger(r.revision)||r.revision<0||typeof r.dirty!=='boolean')return null;return {...r,state:validate(r.state)}}catch(e){return null}};
 function persist(){if(uid&&record){try{storage.setItem(key(uid),JSON.stringify(record))}catch(e){onStatus('error','Không lưu được bản sao trên thiết bị. Hãy xuất dữ liệu.');return false}}return true}
 function report(message='Đã đồng bộ'){onStatus(conflict?'conflict':record?.dirty?'pending':'synced',conflict?'Dữ liệu hai thiết bị khác nhau. Chưa ghi đè bản nào.':message)}
 function install(remote){record={revision:remote.revision,state:validate(remote.state),dirty:false};persist();onState(copy(record.state));report()}
 function schedule(){if(timer)clearTimeout(timer);timer=setTimeout(()=>{timer=null;sync()},650)}
 async function activate(id){
  epoch++;const token=epoch;uid=id;record=null;conflict=null;
  onStatus('loading','Đang tải lịch sử từ đám mây…');
  const cached=readCache(id);
  try{
   const remote=await repo.get(id);if(token!==epoch)return;
   if(remote&&cached?.dirty&&cached.revision!==remote.revision){record=cached;conflict={revision:remote.revision,state:validate(remote.state)};onState(copy(record.state));report();return}
   if(cached?.dirty){record=cached;onState(copy(record.state));report('Đang chờ đồng bộ');await sync();return}
   if(remote){install(remote);return}
   if(cached){record={revision:0,state:cached.state,dirty:true};persist();onState(copy(record.state));report('Đang khôi phục bản lưu');await sync();return}
   // No cloud data: only copy guest history with the learner's explicit permission.
   const guest=validate(getGuest()),migrate=hasProgress(guest)&&confirmMigration();
   record={revision:0,state:migrate?copy(guest):blank(),dirty:true};persist();onState(copy(record.state));report('Đang sao lưu');await sync();
  }catch(e){
   if(token!==epoch)return;
   if(cached){record=cached;onState(copy(record.state));onStatus('error','Đang dùng bản lưu trên thiết bị. Chưa kết nối được đám mây.')}
   else onStatus('error','Không tải được tài khoản. Dữ liệu khách vẫn nguyên vẹn. Thử lại khi có mạng.');
  }
 }
 function save(state){
  if(!uid||!record)return false;
  record.state=copy(validate(state));record.dirty=true;persist();report('Đang chờ đồng bộ');if(!conflict)schedule();return true
 }
 async function sync(){
  if(!uid||!record||busy||conflict)return;
  busy=true;const token=epoch,id=uid;
  try{
   if(record.dirty){
    const snapshot=copy(record.state),before=JSON.stringify(snapshot),revision=record.revision;
    const updated=await repo.write(id,revision,snapshot);
    if(token!==epoch)return;
    if(!updated){
     const remote=await repo.get(id);if(token!==epoch)return;
     if(!remote)throw Error('Cloud record unavailable');
     conflict={revision:remote.revision,state:validate(remote.state)};report();return;
    }
    record.revision=updated.revision;
    record.dirty=JSON.stringify(record.state)!==before;
    persist();report(record.dirty?'Đang chờ đồng bộ':'Đã đồng bộ');if(record.dirty)schedule();
   }else{
    const remote=await repo.get(id);if(token!==epoch)return;
    if(remote&&remote.revision!==record.revision){
     if(record.dirty){conflict={revision:remote.revision,state:validate(remote.state)};report()}
     else install(remote);
    }
   }
  }catch(e){if(token===epoch)onStatus('error','Chưa đồng bộ được. Bản trên thiết bị vẫn được giữ.')}
  finally{busy=false}
 }
 function resolution(choice){
  if(!conflict||!record)return;
  const remote=conflict;conflict=null;
  if(choice==='cloud'){
   // Keep the losing local state recoverable before installing the remote.
   try{storage.setItem(key(uid)+':conflict-backup',JSON.stringify(record.state))}catch(e){conflict=remote;report();return}
   install(remote);
  }else if(choice==='device'){
   try{storage.setItem(key(uid)+':conflict-backup',JSON.stringify(remote.state))}catch(e){conflict=remote;report();return}
   record.revision=remote.revision;record.dirty=true;persist();report('Đang chờ đồng bộ');schedule();
  }else conflict=remote;
 }
 function deactivate(){epoch++;if(timer)clearTimeout(timer);timer=null;uid=null;record=null;conflict=null;onStatus('guest','Lưu trên thiết bị')}
 return {activate,save,sync,resolution,deactivate,get isActive(){return !!record},get accountId(){return uid},get pending(){return !!record?.dirty||!!conflict},get conflict(){return conflict?copy(conflict.state):null},get local(){return record?copy(record.state):null},get backup(){try{return uid?JSON.parse(storage.getItem(key(uid)+':conflict-backup')):null}catch(e){return null}}};
}
if(typeof module!=='undefined'&&module.exports)module.exports={createCoordinator,hasProgress};else root.TMCloudCore={createCoordinator,hasProgress};
})(typeof window!=='undefined'?window:globalThis);
