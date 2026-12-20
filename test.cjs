const fs=require('fs'),vm=require('vm'),assert=require('assert');
const elements={};const node=id=>elements[id]??=( {innerHTML:'',textContent:'',open:false,classList:{toggle(){},remove(){}},parentElement:{classList:{toggle(){}}},showModal(){this.open=true},close(){this.open=false}} )
const stored={};let ctx={window:{scrollTo(){}},document:{getElementById:node,body:{classList:{remove(){}}}},localStorage:{getItem(k){return stored[k]},setItem(k,v){stored[k]=v}},console,setInterval(){},setTimeout(){},clearTimeout(){},Date,Math,URL,Blob};vm.createContext(ctx);vm.runInContext(fs.readFileSync('dist/bank.js','utf8'),ctx);vm.runInContext(fs.readFileSync('dist/app.js','utf8'),ctx);
const test=`
function validate(qs,n,ch) {
 if(qs.length!==n||new Set(qs.map(q=>q.id)).size!==n)throw Error('count/unique');
 ['A','B','C'].forEach((g,i)=>{if(qs.filter(q=>q.group===g).length!==Math.round(n*[.6,.3,.1][i]))throw Error('ratio')});
 if(ch&&qs.some(q=>q.chapter!==ch))throw Error('chapter');
 if(!ch&&new Set(qs.map(q=>q.chapter)).size!==6)throw Error('coverage');
 qs.forEach(q=>{let orig=BANK.find(x=>x.id===q.id);if(q.options[q.answers[0]]!==orig.options[orig.answers[0]])throw Error('shuffle mapping')});
}
for(let i=0;i<40;i++){for(let ch=1;ch<7;ch++){for(let n of [10,20,30])validate(generate(ch,n,'practice'),n,ch)}validate(generate(0,60,'exam'),60,0)}
let a=generate(0,60,'exam');data.active=newSession('exam',0,a);for(let i=0;i<30;i++)data.active.responses[a[i].id]=a[i].answers;for(let i=30;i<50;i++)data.active.responses[a[i].id]=[(a[i].answers[0]+1)%4];finish();
if(result.correct!==30||result.wrong!==20||result.empty!==10||score(result)!=='5.00')throw Error('scoring');
let next=generate(0,60,'exam');validate(next,60,0);if(next.every(q=>a.some(v=>v.id===q.id)))throw Error('same exam');
let snap=JSON.stringify(data.history[0].questions);retryOld();if(JSON.stringify(data.active.questions)!==snap)throw Error('retry mismatch');
data.active.deadline=Date.now()-100;tick();if(data.active||!data.history[0].auto)throw Error('auto submission');
go('history');go('bank');go('wrong');go('stats'); console.log('720 chapter exams and 40 whole exams valid; scoring, old/new exam, auto-submit, history render passed')
`;
vm.runInContext(test,ctx);assert(JSON.parse(stored['testing-master-362-v1']).history.length===2);console.log('Persistence snapshot validated')
vm.runInContext(`
const assertTest=(ok,msg)=>{if(!ok)throw Error(msg)};
const prior=blank();data=prior;
let all=0;
for(let i=0;i<100;i++){
 for(let ch=1;ch<=6;ch++)for(let n of [10,20,30]){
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
assertTest(BANK.length===515&&BANK.filter(q=>q.group==='A').length===155&&BANK.filter(q=>q.group==='B').length===300&&BANK.filter(q=>q.group==='C').length===60,'bank count');
assertTest([26,20,24,34,30,21].every((n,i)=>BANK.filter(q=>q.group==='A'&&q.chapter===i+1).length===n),'CST chapter counts');
assertTest(BANK.every(q=>q.options.length===4&&new Set(q.options).size===4&&q.answers.length&&q.answers.every(i=>Number.isInteger(i)&&i>=0&&i<4)),'question schema');
assertTest(BANK.every(q=>!('originalWrong' in q)),'personal flags remain');
console.log(all+' additional generated exams validated; duplicates, reference/recent variation, late timer, double submit, practice lock, restoration and invalid backup checks passed');
`,ctx)
