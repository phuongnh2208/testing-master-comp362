const fs=require('fs'),vm=require('vm'),assert=require('assert');
const elements={};const node=id=>elements[id]??=( {innerHTML:'',textContent:'',open:false,classList:{toggle(){},remove(){}},parentElement:{classList:{toggle(){}}},showModal(){this.open=true},close(){this.open=false}} )
const stored={};let ctx={window:{scrollTo(){}},document:{getElementById:node,body:{classList:{remove(){}}}},localStorage:{getItem(k){return stored[k]},setItem(k,v){stored[k]=v}},console,setInterval(){},setTimeout(){},clearTimeout(){},Date,Math,URL,Blob};vm.createContext(ctx);vm.runInContext(fs.readFileSync('dist/bank.js','utf8'),ctx);vm.runInContext(fs.readFileSync('dist/predictions.js','utf8'),ctx);vm.runInContext(fs.readFileSync('dist/notes.js','utf8'),ctx);vm.runInContext(fs.readFileSync('dist/app.js','utf8'),ctx);
const test=`
function validate(qs,n,ch) {
 if(qs.length!==n||new Set(qs.map(q=>q.id)).size!==n)throw Error('count/unique');
 ['A','B','C'].forEach((g,i)=>{if(qs.filter(q=>q.group===g).length!==Math.round(n*[.7,.2,.1][i]))throw Error('ratio')});
 if(ch&&qs.some(q=>q.chapter!==ch))throw Error('chapter');
 if(!ch&&new Set(qs.map(q=>q.chapter)).size!==6)throw Error('coverage');
 qs.forEach(q=>{let orig=BANK.find(x=>x.id===q.id);if(q.options[q.answers[0]]!==orig.options[orig.answers[0]])throw Error('shuffle mapping')});
}
for(let i=0;i<40;i++){for(let ch=1;ch<7;ch++){for(let n of [10,20,30].filter(n=>available(ch,n)))validate(generate(ch,n,'practice'),n,ch)}validate(generate(0,60,'exam'),60,0)}
let a=generate(0,60,'exam');data.active=newSession('exam',0,a);for(let i=0;i<30;i++)data.active.responses[a[i].id]=a[i].answers;for(let i=30;i<50;i++)data.active.responses[a[i].id]=[(a[i].answers[0]+1)%4];finish();
if(result.correct!==30||result.wrong!==20||result.empty!==10||score(result)!=='5.00')throw Error('scoring');
let next=generate(0,60,'exam');validate(next,60,0);if(next.every(q=>a.some(v=>v.id===q.id)))throw Error('same exam');
let snap=JSON.stringify(data.history[0].questions);retryOld();if(JSON.stringify(data.active.questions)!==snap)throw Error('retry mismatch');
data.active.deadline=Date.now()-100;tick();if(data.active||!data.history[0].auto)throw Error('auto submission');
go('history');go('bank');go('wrong');go('stats'); console.log('680 chapter exams and 40 whole exams valid; scoring, old/new exam, auto-submit, history render passed')
`;
vm.runInContext(test,ctx);assert(JSON.parse(stored['testing-master-362-v1']).history.length===2);console.log('Persistence snapshot validated')
vm.runInContext(`
const assertTest=(ok,msg)=>{if(!ok)throw Error(msg)};
const prior=blank();data=prior;
let all=0;
for(let i=0;i<100;i++){
 for(let ch=1;ch<=6;ch++)for(let n of [10,20,30].filter(n=>available(ch,n))){
  const q=generate(ch,n,'practice');validate(q,n,ch);assertTest(new Set(q.map(questionKey)).size===n,'duplicate text');all++;
 }
 let q=generate(0,60,'exam');validate(q,60,0);assertTest(new Set(q.map(questionKey)).size===60,'duplicate text');all++;
 data.recent['exam:0:60']=q.map(x=>x.id);let q2=generate(0,60,'exam');assertTest(q2.some(x=>!q.some(y=>y.id===x.id)),'recent repeated');validate(q2,60,0);all++;
}
const older=generate(3,30,'practice');let ref={questions:older};let newer=generate(3,30,'practice',ref);assertTest(newer.some(q=>!older.some(x=>x.id===q.id)),'reference repeated');
data.active=newSession('exam',0,generate(0,60,'exam'));const before=data.active.questions[0].id;data.active.deadline=Date.now()-1;choose(0);assertTest(data.active===null&&data.history[0].auto&&data.history[0].empty===60&&!data.history[0].responses[before],'late response accepted');
let historyCount=data.history.length;finish();assertTest(data.history.length===historyCount,'double submission');
data.active=newSession('practice',1,generate(1,10,'practice'));const chosen=data.active.questions[0];choose(chosen.answers[0]);checkAnswer();const prevAnswer=data.active.responses[chosen.id][0];choose((prevAnswer+1)%4);assertTest(data.active.responses[chosen.id][0]===prevAnswer,'locked answer changed');
save();let restored=readState(JSON.parse(localStorage.getItem(KEY)));assertTest(restored.active.id===data.active.id&&restored.active.responses[chosen.id][0]===prevAnswer,'resume lost');assertTest(restored.history[0].empty===60,'history changed');
const bad=JSON.parse(JSON.stringify(data));bad.active.questions[0].id="x';alert(1)//";let rejected=false;try{readState(bad)}catch(e){rejected=true}assertTest(rejected,'invalid id accepted');
const badOpt=JSON.parse(JSON.stringify(data));badOpt.active.questions[0].options[0]='<script>alert(1)</script>';rejected=false;try{readState(badOpt)}catch(e){rejected=true}assertTest(rejected,'invalid option accepted');
const badStat=JSON.parse(JSON.stringify(data));badStat.answers[chosen.id]={total:1,correct:2,wrong:0,last:true};rejected=false;try{readState(badStat)}catch(e){rejected=true}assertTest(rejected,'invalid stats accepted');
const altered=JSON.parse(JSON.stringify(data));altered.history[0].correct=60;assertTest(readState(altered).history[0].correct===0,'tampered score accepted');
assertTest(BANK.length===575&&ORIGINAL_BANK.length===515&&BANK.filter(q=>q.group==='D').length===60&&BANK.filter(q=>q.group==='A').length===155&&BANK.filter(q=>q.group==='B').length===300&&BANK.filter(q=>q.group==='C').length===60,'bank count');
assertTest([26,20,24,34,30,21].every((n,i)=>BANK.filter(q=>q.group==='A'&&q.chapter===i+1).length===n),'CST chapter counts');
assertTest(BANK.every(q=>q.options.length===4&&new Set(q.options).size===4&&q.answers.length&&q.answers.every(i=>Number.isInteger(i)&&i>=0&&i<4)),'question schema');
assertTest(BANK.every(q=>!('originalWrong' in q)),'personal flags remain');
console.log(all+' additional generated exams validated; duplicates, reference/recent variation, late timer, double submit, practice lock, restoration and invalid backup checks passed');
`,ctx)

vm.runInContext(`
data=blank();
for(let ch=1;ch<=6;ch++)for(let [kind,g] of Object.entries(SOURCE_MODE)){
 const total=count(ch,g);
 for(let n of [...new Set([5,10,20,total].filter(n=>n<=total))]){
  const qs=generate(ch,n,kind);
  assertTest(qs.length===n&&new Set(qs.map(q=>q.id)).size===n&&qs.every(q=>q.chapter===ch&&q.group===g),'source isolation');
  assertTest(qs.every(q=>q.answers.map(i=>q.options[i]).join('|')===BANK.find(b=>b.id===q.id).answers.map(i=>BANK.find(b=>b.id===q.id).options[i]).join('|')),'answer mapping');
 }
 const qs=generate(ch,total,kind);
 assertTest(qs.length===BANK.filter(q=>q.chapter===ch&&q.group===g).length,'all questions');
 data.active=newSession(kind,ch,qs);
 const q=qs[0];choose(q.answers[0]);checkAnswer();save();
 assertTest(readState(JSON.parse(localStorage.getItem(KEY))).active.kind===kind,'source resume');
 const tampered=JSON.parse(JSON.stringify(data));tampered.active.questions[0]=questionCopy(BANK.find(q=>q.chapter===ch&&q.group!==g));
 let rejected=false;try{readState(tampered)}catch(e){rejected=true}
 assertTest(rejected,'source tamper accepted');
 finish();const restored=readState(JSON.parse(localStorage.getItem(KEY)));
 assertTest(restored.history[0].kind===kind&&restored.history[0].correct===1,'source history');
 newFromResult();
 assertTest(data.active.kind===kind&&data.active.questions.every(q=>q.group===g&&q.chapter===ch),'new source set');
 data.active=null;
 retryOld();assertTest(data.active.kind===kind&&JSON.stringify(data.active.questions)===JSON.stringify(qs),'retry source');
 data.active=null;
 selectChapter(ch,kind);assertTest($('content').innerHTML.includes('Tất cả ('+total+')'),'full-count control missing');
}
go('teacher');assertTest($('content').innerHTML.includes('26 câu')&&$('content').innerHTML.includes('34 câu'),'quiz chapter counts not rendered');
go('terms');assertTest($('content').innerHTML.includes('66 câu')&&$('content').innerHTML.includes('78 câu'),'term chapter counts not rendered');
assertTest(readState(JSON.parse(JSON.stringify(data))).history.length===18,'history restoration');
console.log('Source modes passed: all six chapters, exact source counts, answer mapping, full sets, resume, tamper detection, new/old attempts, history and chapter UI');
`,ctx)

vm.runInContext(`
data=blank();
const legacyQs=['A','B','C'].flatMap((g,i)=>BANK.filter(q=>q.chapter===2&&q.group===g).slice(0,[18,9,3][i]));
const legacy=newSession('practice',2,legacyQs);data.active=legacy;
let loaded=readState(JSON.parse(JSON.stringify(data)));assertTest(loaded.active.questions.length===30&&matchesQuota(loaded.active.questions,LEGACY_PERCENT),'legacy active rejected');
finish();loaded=readState(JSON.parse(JSON.stringify(data)));assertTest(loaded.history[0].id===legacy.id,'legacy history rejected');
retryOld();assertTest(matchesQuota(data.active.questions,LEGACY_PERCENT),'legacy retry changed');
data.active=null;newFromResult();assertTest(page==='config'&&cfg.chapter===2&&cfg.count===20,'legacy new exam fallback');
assertTest(!available(2,30)&&available(2,20)&&[1,3,4,5,6].every(ch=>available(ch,30)),'mixed availability');
assertTest($('content').innerHTML.includes('đề 30 câu cần 21 câu quiz'),'chapter 2 explanatory note');
let badQuota=false;try{generate(2,30,'practice')}catch(e){badQuota=true}assertTest(badQuota,'insufficient mixed quota accepted');
const full=generate(0,60,'exam');assertTest([42,12,6].every((n,i)=>full.filter(q=>q.group===['A','B','C'][i]).length===n),'new full exam quota');
const oldExamQs=['A','B','C'].flatMap((g,i)=>{let list=BANK.filter(q=>q.group===g);if(g==='A'){const first=Array.from({length:6},(_,c)=>list.find(q=>q.chapter===c+1));return first.concat(list.filter(q=>!first.includes(q)).slice(0,30))}return list.slice(0,[36,18,6][i])});
data.active=newSession('exam',0,oldExamQs);assertTest(matchesQuota(readState(JSON.parse(JSON.stringify(data))).active.questions,LEGACY_PERCENT),'legacy exam rejected');
data.active=null;go('home');assertTest($('content').innerHTML.includes('70:20:10')&&!$('content').innerHTML.includes('60:30:10'),'home ratio outdated');
go('exam');assertTest($('content').innerHTML.includes('<strong>42</strong>')&&$('content').innerHTML.includes('<strong>12</strong>'),'exam split outdated');
console.log('70/20/10 quota, insufficient chapter handling, old 60/30/10 history/resume/retry and UI passed');
`,ctx)

vm.runInContext(`
data=blank();
const gridQs=generate(0,60,'exam');data.active=newSession('exam',0,gridQs);
for(let i=0;i<40;i++)data.active.responses[gridQs[i].id]=gridQs[i].answers;
for(let i=40;i<55;i++)data.active.responses[gridQs[i].id]=[(gridQs[i].answers[0]+1)%gridQs[i].options.length];
finish();
const gridHtml=questionResultGrid(result);
const gridCount=(state)=>gridHtml.split('class="result-question '+state).length-1;
assertTest(gridCount('correct')===40&&gridCount('incorrect')===15&&gridCount('empty')===5,'wrong grid colors');
assertTest(gridHtml.includes('aria-label="Câu 1 · Đúng"')&&gridHtml.includes('aria-label="Câu 41 · Sai"')&&gridHtml.includes('aria-label="Câu 60 · Bỏ trống"'),'wrong question labels or order');
assertTest($('content').innerHTML.includes(gridHtml)&&$('content').innerHTML.includes('Câu 1 / 60'),'grid or initial detail missing');
const attemptId=result.id, snapshot=JSON.stringify(result.responses);
let focused=false;$('result-cell-40').focus=()=>{focused=true};
openResultQuestion(40,true);
assertTest(page==='result'&&resultSelection===40&&focused&&$('result-detail').innerHTML.includes('Câu 41 / 60')&&$('result-detail').innerHTML.includes(esc(gridQs[40].q))&&!$('result-detail').innerHTML.includes('Câu 1 / 60'),'inline question navigation failed');
assertTest($('result-navigation').innerHTML.includes('id="result-cell-40" class="result-question incorrect current" aria-pressed="true"'),'current indicator missing');
assertTest($('result-detail').innerHTML.includes('Bạn đã chọn:')&&$('result-detail').innerHTML.includes('Đáp án:'),'answer review missing');
openResultQuestion(59);assertTest($('result-detail').innerHTML.includes('Câu 60 / 60')&&$('result-detail').innerHTML.includes('Chưa trả lời'),'empty review missing');
openResultQuestion(60);assertTest(resultSelection===59,'out of range navigation accepted');
markResultQuestion();assertTest(data.marks[gridQs[59].id]&&$('result-detail').innerHTML.includes('Đã đánh dấu'),'bookmark lost');
openResultQuestion(58);assertTest(resultSelection===58,'previous navigation failed');
assertTest(result.id===attemptId&&JSON.stringify(result.responses)===snapshot,'review modified answers');
reviewResult('incorrect');assertTest(page==='review'&&$('content').innerHTML.includes('Câu 41'),'legacy filter view lost');
go('result');assertTest($('content').innerHTML.includes('Câu 59 / 60'),'return lost selection');
let saved=readState(JSON.parse(JSON.stringify(data)));data=saved;viewHistory(0);
assertTest($('content').innerHTML.includes('Bảng câu hỏi')&&$('content').innerHTML.includes('Câu 59 / 60'),'history result grid missing');
data.active=newSession('quiz-only',2,generate(2,10,'quiz-only'));finish();
assertTest(resultSelection===0&&questionResultGrid(result).split('class="result-question empty').length-1===10&&$('content').innerHTML.includes('Câu 1 / 10'),'new attempt reset failed');
console.log('Inline question review passed: 60 ordered buttons, status colors, same-page detail, selected answer, previous/next, bookmark, unchanged answers, history and new attempt reset');
`,ctx)

vm.runInContext(`
go('history');
const backupHtml=$('content').innerHTML;
assertTest(backupHtml.includes('Nhập bản sao</button></div><input type="file" id="import" accept=".json,application/json" hidden'),'file picker not hidden outside button row');
assertTest(backupHtml.includes('onclick="exportData()"')&&backupHtml.includes('onclick="openBackupPicker()"'),'backup buttons missing');
let pickerOpened=false;$('import').click=()=>{pickerOpened=true};openBackupPicker();assertTest(pickerOpened,'hidden picker does not open');
console.log('Backup controls passed: hidden file picker outside the button row, export and import actions retained');
`,ctx)
assert(fs.readFileSync('dist/style.css','utf8').includes('#import[hidden]{display:none!important}'),'file picker CSS not hidden');

vm.runInContext(`
data=blank();save();const guestBefore=localStorage.getItem(KEY);
let uploaded=null;window.TMCloud={active:true,save:s=>{uploaded=JSON.parse(JSON.stringify(s))}};
data.marks[BANK[0].id]=true;save();
assertTest(!!uploaded.marks[BANK[0].id]&&localStorage.getItem(KEY)===guestBefore,'signed-in save overwrote guest data');
window.TMCloud=null;console.log('Account and guest storage routing PASS');
`,ctx)

vm.runInContext(`
data=blank();
assertTest(ORIGINAL_BANK.length===515 && BANK.length===575,'legacy bank unchanged');
assertTest(new Set(BANK.map(q=>q.id)).size===575,'unique ids');
for(let ch=1;ch<=6;ch++){
 const qs=generate(ch,10,'prediction-only');
 assertTest(qs.length===10&&qs.every(q=>q.group==='D'&&q.chapter===ch),'prediction isolation');
 assertTest(new Set(qs.map(q=>questionKey(q))).size===10,'prediction duplicates');
 assertTest(qs.every(q=>!ORIGINAL_BANK.some(o=>o.group==='A'&&questionKey(o)===questionKey(q))),'teacher duplicates');
 let short=generate(ch,5,'prediction-only');assertTest(short.length===5,'short prediction practice');
 assertTest(generate(ch,10,'practice').every(q=>q.group!=='D'),'mixed chapter leaked predictions');
}
assertTest(generate(0,60,'exam').every(q=>q.group!=='D'),'exam leaked predictions');
go('predictions');assertTest(($('content').innerHTML.split('10 câu</span>').length-1)===6,'six prediction chapter cards');
selectChapter(1,'prediction-only');assertTest($('content').innerHTML.includes('Tất cả (10)')&&$('content').innerHTML.includes('5 câu'),'prediction counts');
openBank(1,'D');assertTest(filteredBank().length===10&&$('content').innerHTML.includes('Câu dự đoán'),'bank filter');
console.log('Prediction mode: 60 new questions, six chapters, 5/10 counts, source isolation, exact teacher stem comparison and bank filter passed');
`,ctx)

vm.runInContext(`
assertTest(Object.keys(window.STUDY_NOTES).length===6,'notes chapters');
for(let ch=1;ch<=6;ch++){
 openNotes(ch);assertTest($('content').innerHTML.includes('Chương '+ch+' ·')&&$('content').innerHTML.includes('Luyện câu dự đoán'),'notes page');
 assertTest(window.STUDY_NOTES[ch].rows.length>=12,'notes coverage');
 assertTest($('note-rows').innerHTML.includes('note-caution'),'quiz caveat shown');
}
openNotes(4);noteQuery='bva';renderNoteRows();assertTest($('note-rows').innerHTML.includes('BVA')&&!$('note-rows').innerHTML.includes('Đoán lỗi'),'notes search');
noteQuery='zzzzzz';renderNoteRows();assertTest($('note-rows').innerHTML.includes('Không tìm thấy'),'notes search empty');
console.log('Notes: six chapters, key-fact cards, quiz exceptions, search, practice links PASS');
`,ctx)

vm.runInContext(`
for(const chapter of Object.values(window.STUDY_NOTES)){
 for(const row of chapter.rows)assertTest(Array.isArray(row.points)&&row.points.length>0,'missing note points');
}
openNotes(1);
assertTest($('note-rows').innerHTML.includes('<ol class="note-points">'),'ordered principles');
assertTest(($('note-rows').innerHTML.match(/<li>/g)||[]).length>=30,'multi-line notes');
assertTest($('note-rows').innerHTML.includes('<strong class="note-key">Testing</strong>'),'highlighted testing keyword');
assertTest(notePoint('<script>')==='&lt;script&gt;','escape note point');
console.log('Note formatting: all chapters structured, ordered principles, bullet points and escaped keyword emphasis PASS');
`,ctx)

vm.runInContext(`
openNotes(3);
let rolesHtml=$('note-rows').innerHTML;
assertTest((rolesHtml.match(/class="note-compare-table"/g)||[]).length===5,'five static testing tables');
for(const role of ['Author','Management','Review Leader','Moderator','Reviewer','Scribe','Walkthrough','Inspection'])assertTest(rolesHtml.includes(role),'missing '+role);
noteQuery='moderator';renderNoteRows();assertTest($('note-rows').innerHTML.includes('note-compare-table')&&$('note-rows').innerHTML.includes('Moderator'),'search review tables');
openNotes(5);rolesHtml=$('note-rows').innerHTML;
assertTest((rolesHtml.match(/class="note-compare-table"/g)||[]).length===8,'eight management tables');
for(const role of ['Test Manager','Test Lead','Tester','Developer'])assertTest(rolesHtml.includes(role),'missing '+role);
noteQuery='zzzzzz';renderNoteRows();assertTest($('note-rows').innerHTML.includes('Không tìm thấy'),'comparison empty search');
const expected=[6,7,5,6,8,7];
let totalTables=0;
for(let ch=1;ch<=6;ch++){
 openNotes(ch);
 const chapter=window.STUDY_NOTES[ch],html=$('note-rows').innerHTML;
 assertTest(chapter.tables.length===expected[ch-1],'chapter '+ch+' comparison data');
 assertTest((html.match(/class="note-compare-table"/g)||[]).length===expected[ch-1],'chapter '+ch+' comparison rendering');
 assertTest(html.includes('Bảng so sánh ('+expected[ch-1]+')')&&html.includes('id="note-table-0"'),'jump menu');
 assertTest(new Set(chapter.tables.map(t=>t.title)).size===chapter.tables.length,'distinct table topics');
 for(const t of chapter.tables){assertTest(t.headers.length===3&&t.tip&&t.rows.length>=2&&t.rows.every(r=>r.length===3&&r.every(c=>typeof c==='string'&&c.trim())),'valid rows and exam cue')}
 totalTables+=chapter.tables.length;
}
assertTest(totalTables===39,'39 comparison tables');
openNotes(2);noteQuery='bottom-up';renderNoteRows();assertTest($('note-rows').innerHTML.includes('Top-down – Bottom-up'),'search chapter 2 table');
openNotes(6);noteQuery='keyword-driven';renderNoteRows();assertTest($('note-rows').innerHTML.includes('Data-driven – Keyword-driven'),'search chapter 6 table');
console.log('Comparison tables: all 39 tables across six chapters, original roles, row schema, jump menu and search PASS');
`,ctx)

vm.runInContext(`
{
data=blank();
go('exam');
assertTest($('content').innerHTML.includes('Thi chỉ quiz + thuật ngữ')&&$('content').innerHTML.includes('Đề thi hỗn hợp gốc'),'both exam choices');
assertTest($('content').innerHTML.includes('<strong>18</strong>'),'70/30 count shown');
for(let i=0;i<150;i++){
 const qs=generate(0,60,'exam-ab');
 assertTest(qs.length===60&&matchesQuota(qs,QUIZ_TERMS_PERCENT)&&qs.every(q=>['A','B'].includes(q.group)),'AB quota');
 assertTest(new Set(qs.map(questionKey)).size===60&&new Set(qs.map(q=>q.chapter)).size===6,'AB uniqueness, coverage');
 for(const q of qs){const orig=BANK.find(x=>x.id===q.id);assertTest(q.answers.every(j=>orig.answers.some(k=>orig.options[k]===q.options[j])),'AB answer mapping')}
 data.recent['exam-ab:0:60']=qs.map(q=>q.id);
}
start('exam-ab',0,60);
assertTest(data.active.deadline&&data.active.label.includes('Quiz + Thuật ngữ'),'timed AB session');
assertTest($('content').innerHTML.includes('id="clock"')&&!$('content').innerHTML.includes('Kiểm tra đáp án'),'no instant feedback');
const first=data.active.questions[0];choose(first.answers[0]);checkAnswer();assertTest(!data.active.checked[first.id],'AB check blocked');
let restored=readState(JSON.parse(JSON.stringify(data)));
assertTest(restored.active.kind==='exam-ab'&&restored.active.deadline===restored.active.start+3600000&&restored.recent['exam-ab:0:60'].length===60,'AB restore');
for(const group of ['C','D']){
 const bad=JSON.parse(JSON.stringify(data));bad.active.questions[0]=questionCopy(BANK.find(q=>q.group===group));let rejected=false;try{readState(bad)}catch(e){rejected=true}assertTest(rejected,'invalid source accepted');
}
finish();assertTest(result.kind==='exam-ab'&&stats().exams.length===1,'AB history/stats');
assertTest(readState(JSON.parse(JSON.stringify(data))).history[0].kind==='exam-ab','AB completed restore');
const snapshot=JSON.stringify(result.questions);retryOld();assertTest(JSON.stringify(data.active.questions)===snapshot&&data.active.deadline,'AB exact retry');
data.active.deadline=Date.now()-10;tick();assertTest(data.active===null&&result.auto,'AB auto submit');
const oldAB=result.questions.map(q=>q.id);newFromResult();assertTest(data.active.kind==='exam-ab'&&matchesQuota(data.active.questions,QUIZ_TERMS_PERCENT)&&data.active.questions.some(q=>!oldAB.includes(q.id)),'AB new attempt');
data.active=null;start('exam',0,60);assertTest(matchesQuota(data.active.questions,MIX_PERCENT)&&data.active.questions.every(q=>q.group!=='D'),'original unchanged');
assertTest(readState(JSON.parse(JSON.stringify(data))).history.length===2,'old and new storage coexist');
console.log('AB exam: 150 generated exams, exact 42/18, all chapters, timer, no feedback, restoration, invalid sources, history, retry, new exam and old mode PASS');
}
`,ctx)
