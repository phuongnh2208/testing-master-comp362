(function(){
'use strict';
const conf=window.TMCloudConfig||{};
if(!conf.url||!conf.key||!window.TMSupabase||!window.TMCloudCore)return;
const client=window.TMSupabase.createClient(conf.url,conf.key,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
let sessionId=null,sessionEmail='',state='guest',statusText='Lưu trên thiết bị';
const repo={
 async get(id){
  const {data,error}=await client.from('study_progress').select('revision,state').eq('user_id',id).maybeSingle();
  if(error)throw error;return data;
 },
 async write(id,revision,snapshot){
  if(revision===0){
   const {data,error}=await client.from('study_progress').insert({user_id:id,revision:1,state:snapshot}).select('revision').single();
   if(error?.code==='23505')return null;if(error)throw error;return data;
  }
  const {data,error}=await client.from('study_progress').update({revision:revision+1,state:snapshot}).eq('user_id',id).eq('revision',revision).select('revision').maybeSingle();
  if(error)throw error;return data;
 }
};
const coordinator=window.TMCloudCore.createCoordinator({
 repo,storage:localStorage,validate:readState,blank,
 getGuest:()=>{try{return readState(JSON.parse(localStorage.getItem(KEY))||blank())}catch(e){return blank()}},
 confirmMigration:()=>window.confirm('Tài khoản Google chưa có lịch sử. Sao chép toàn bộ lịch sử, tiến độ và bài đang làm trên trình duyệt này lên tài khoản? Bản lưu cũ vẫn được giữ nguyên.'),
 onState:incoming=>{data=incoming;result=null;review=null;if($('modal').open)$('modal').close();go('home');if(data.active?.deadline&&timeLeft(data.active)===0)finish(true)},
 onStatus:(next,message)=>{state=next;statusText=message;renderCloudUI()}
});
function renderCloudUI(){
 const account=$('cloud-account'),side=$('cloud-status'),controls=$('cloud-controls');
 if(!account||!side||!controls)return;
 account.replaceChildren();
 const button=document.createElement('button');button.type='button';button.className='btn outline cloud-account-btn';
 button.textContent=sessionId?'Đăng xuất':'Đăng nhập Google';
 button.onclick=sessionId?signOut:signIn;
 account.append(button);
 side.textContent=sessionId?statusText:'Lưu trên thiết bị · Đăng nhập để đồng bộ';
 controls.replaceChildren();
 if(sessionId){
  const email=document.createElement('small');email.textContent=sessionEmail;email.className='cloud-email';controls.append(email);
  const sync=document.createElement('button');sync.className='btn outline';sync.textContent='Đồng bộ ngay';
  sync.onclick=()=>coordinator.isActive?coordinator.sync():coordinator.activate(sessionId);controls.append(sync);
  if(state==='conflict'){
   const resolve=document.createElement('button');resolve.className='btn primary';resolve.textContent='Giải quyết xung đột';resolve.onclick=showConflict;controls.append(resolve)
  }
  if(coordinator.backup){
   const backup=document.createElement('button');backup.className='btn outline';backup.textContent='Tải bản sao xung đột';backup.onclick=()=>downloadBackup(coordinator.backup,'testing-master-conflict-backup.json');controls.append(backup)
  }
 }
}
function downloadBackup(snapshot,filename){
 if(!snapshot)return;const url=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function showConflict(){
 const remote=coordinator.conflict;if(!remote)return;
 const m=$('modal');m.innerHTML='<div class="modal-card"><h2>Hai thiết bị có dữ liệu khác nhau</h2><p class="sub">Chưa ghi đè bản nào. Tải cả hai bản để bảo toàn dữ liệu, rồi chọn bản muốn dùng. Bản còn lại cũng được lưu phục hồi trên thiết bị này.</p><div class="actions"><button id="cloud-export-local" class="btn outline">Tải bản thiết bị</button><button id="cloud-export-remote" class="btn outline">Tải bản đám mây</button></div><div class="actions"><button id="cloud-cancel" class="btn outline">Để sau</button><button id="cloud-use-remote" class="btn outline">Dùng bản đám mây</button><button id="cloud-use-local" class="btn primary">Dùng bản thiết bị</button></div></div>';
 $('cloud-export-local').onclick=()=>downloadBackup(coordinator.local,'testing-master-device.json');
 $('cloud-export-remote').onclick=()=>downloadBackup(remote,'testing-master-cloud.json');
 $('cloud-cancel').onclick=()=>m.close();
 $('cloud-use-remote').onclick=()=>{m.close();coordinator.resolution('cloud')};
 $('cloud-use-local').onclick=()=>{m.close();coordinator.resolution('device')};
 m.showModal();
}
async function signIn(){
 try{
  // Keep the callback on the same deployed origin so the original localStorage is available.
  const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
  if(error)throw error;
 }catch(e){toast('Không thể đăng nhập Google. Hãy thử lại.')}
}
async function signOut(){
 await coordinator.sync();
 if(coordinator.pending&&!window.confirm('Có dữ liệu chưa đồng bộ. Vẫn đăng xuất? Bản trên thiết bị sẽ được giữ lại cho tài khoản này.'))return;
 try{const {error}=await client.auth.signOut({scope:'local'});if(error)throw error}catch(e){toast('Chưa đăng xuất được.')}
}
function onAuth(session){
 const next=session?.user?.id||null;
 if(next===sessionId)return;
 if(!next){
  coordinator.deactivate();sessionId=null;sessionEmail='';
  try{data=readState(JSON.parse(localStorage.getItem(KEY))||blank())}catch(e){data=blank()}
  result=null;review=null;go('home');renderCloudUI();return;
 }
 // Prevent another account's state from becoming visible or writable after a switch.
 coordinator.deactivate();
 try{data=readState(JSON.parse(localStorage.getItem(KEY))||blank())}catch(e){data=blank()}
 result=null;review=null;go('home');
 sessionId=next;sessionEmail=session.user.email||'Tài khoản Google';renderCloudUI();coordinator.activate(next);
}
window.TMCloud={save:s=>coordinator.save(s),get active(){return coordinator.isActive}};
client.auth.onAuthStateChange((_event,session)=>{setTimeout(()=>onAuth(session),0)});
window.addEventListener('online',()=>coordinator.sync());
window.addEventListener('focus',()=>coordinator.sync());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')coordinator.sync()});
setInterval(()=>{if(sessionId)coordinator.sync()},15000);
renderCloudUI();
})();
