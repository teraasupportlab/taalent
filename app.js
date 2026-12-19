'use strict';
const ui={
welcome:L('Hallo! Ik ben sAAm.','Привіт! Я sAAm.','مرحبًا! أنا sAAm.','Hello! I am sAAm.'),
welcometext:L('Jouw taalmaatje. Samen leren we Nederlands, stap voor stap. Je hoeft nog geen Nederlands te kennen.','Твій мовний друг. Разом ми вивчатимемо нідерландську крок за кроком. Тобі не потрібно знати нідерландську.','رفيقك في تعلم اللغة. نتعلم الهولندية معًا خطوة بخطوة. لا تحتاج إلى معرفة الهولندية مسبقًا.','Your language buddy. Together we learn Dutch step by step. You do not need to know any Dutch yet.'),
select:L('Kies je ondersteuningstaal','Обери мову підтримки','اختر لغة المساعدة','Choose your support language'),
start:L('Start met leren','Почати навчання','ابدأ التعلم','Start learning'),
modules:L('De 15 modules','15 модулів','الوحدات الـ15','The 15 modules'),
menudesc:L('Begin bij module 1. Leer in je eigen tempo.','Почни з модуля 1. Вчися у власному темпі.','ابدأ بالوحدة الأولى. تعلم حسب سرعتك.','Start with module 1. Learn at your own pace.'),
lessons:L('lessen','уроків','دروس','lessons'),
completed:L('voltooid','завершено','مكتمل','completed'),
soon:L('Binnenkort','Незабаром','قريبًا','Coming soon'),
unavailable:L('Deze module komt in een volgende versie beschikbaar. Begin ondertussen met module 1.','Цей модуль буде доступний у наступній версії. Почни з модуля 1.','ستتوفر هذه الوحدة في إصدار لاحق. ابدأ بالوحدة الأولى الآن.','This module will be available in a later version. Start with module 1 for now.'),
back:L('Terug','Назад','رجوع','Back'),
modulemenu:L('Alle modules','Усі модулі','جميع الوحدات','All modules'),
explain:L('Uitleg','Пояснення','الشرح','Explanation'),
practice:L('Oefenen','Вправи','تدريب','Practice'),
test:L('Toets','Тест','اختبار','Test'),
listen:L('Luister','Послухай','استمع','Listen'),
slow:L('Langzaam','Повільно','ببطء','Slow'),
repeat:L('Klik op een voorbeeld. Luister en zeg het hardop na.','Натисни на приклад. Послухай і повтори вголос.','اضغط على مثال. استمع وكرر بصوت عالٍ.','Click an example. Listen and repeat aloud.'),
next:L('Volgende','Далі','التالي','Next'),
check:L('Controleer','Перевірити','تحقق','Check'),
answer:L('Typ hier','Напиши тут','اكتب هنا','Type here'),
good:L('Goed gedaan!','Молодець!','أحسنت!','Well done!'),
bad:L('Nog niet helemaal. Het juiste antwoord is:','Не зовсім. Правильна відповідь:','ليس تمامًا. الإجابة الصحيحة:','Not quite. The correct answer is:'),
retry:L('Opnieuw oefenen','Повторити вправи','تدرب مرة أخرى','Practise again'),
practiceDone:L('Oefening klaar!','Вправу завершено!','انتهى التدريب!','Practice complete!'),
testDone:L('Toets afgerond','Тест завершено','انتهى الاختبار','Test finished'),
pass:L('Je hebt deze les voltooid. Ga verder met de volgende les.','Ти завершив цей урок. Переходь до наступного.','لقد أكملت هذا الدرس. انتقل إلى الدرس التالي.','You completed this lesson. Continue to the next lesson.'),
fail:L('Oefen nog een keer en probeer de toets opnieuw. Je hebt 80% nodig.','Потренуйся ще раз і повтори тест. Потрібно 80%.','تدرب مرة أخرى وأعد الاختبار. تحتاج إلى 80٪.','Practise again and retry the test. You need 80%.'),
practiceMsg:L('Je mag altijd opnieuw oefenen. Klaar? Doe de toets.','Можна вправлятися знову. Готовий? Пройди тест.','يمكنك التدرب مرة أخرى دائمًا. هل أنت مستعد؟ خذ الاختبار.','You can always practise again. Ready? Take the test.'),
nextLesson:L('Volgende les','Наступний урок','الدرس التالي','Next lesson'),
moduleDone:L('Je hebt de laatste les bereikt. Bekijk je voortgang in het menu.','Ти дійшов до останнього уроку. Переглянь прогрес у меню.','لقد وصلت إلى الدرس الأخير. راجع تقدمك في القائمة.','You reached the last lesson. Check your progress in the menu.'),
correct:L('goed','правильно','صحيح','correct'),
voiceError:L('Geen Nederlandse stem beschikbaar. Installeer of activeer een Nederlandse voorleesstem in je browser of apparaat.','Немає нідерландського голосу. Увімкни або встанови нідерландський голос у браузері чи на пристрої.','لا يتوفر صوت هولندي. ثبّت أو فعّل صوتًا هولنديًا في المتصفح أو الجهاز.','No Dutch voice available. Install or enable a Dutch voice on your browser or device.'),
help:L('Hulp','Допомога','مساعدة','Help'),
helpDesc:L('Kies een taal. Lees de uitleg, luister en zeg na. Oefen en maak daarna de toets. Je voortgang blijft in deze browser op dit apparaat. Voor enkele zinnen is een Nederlandse voorleesstem nodig; losse woorden zijn opnames.','Обери мову. Читай пояснення, слухай і повторюй. Виконай вправи й тест. Прогрес зберігається в цьому браузері на пристрої. Для деяких речень потрібний нідерландський голос; окремі слова мають записи.','اختر اللغة. اقرأ الشرح واستمع وكرر. تدرب ثم أجر الاختبار. يُحفظ تقدمك في هذا المتصفح على الجهاز. تحتاج بعض الجمل إلى صوت هولندي؛ الكلمات المنفردة تسجيلات.','Choose a language. Read the explanation, listen and repeat. Practise, then take the test. Progress stays in this browser on this device. A Dutch voice is needed for a few sentences; single words use recordings.'),
reset:L('Voortgang wissen','Очистити прогрес','حذف التقدم','Clear progress'),
confirm:L('Wil je alle voortgang op dit apparaat wissen?','Видалити весь прогрес на цьому пристрої?','هل تريد حذف كل التقدم على هذا الجهاز؟','Clear all progress on this device?'),
local:L('Voortgang op dit apparaat','Прогрес на цьому пристрої','التقدم على هذا الجهاز','Progress on this device'),
noStorage:L('Opslag niet beschikbaar','Зберігання недоступне','التخزين غير متاح','Storage unavailable'),
question:L('Vraag','Запитання','سؤال','Question'),
page:L('Pagina','Сторінка','صفحة','Page'),
best:L('Beste score','Найкращий результат','أفضل نتيجة','Best score'),
starttest:L('Start de toets','Почати тест','ابدأ الاختبار','Start test'),
startpractice:L('Start oefenen','Почати вправи','ابدأ التدريب','Start practice'),
notempty:L('Typ eerst je antwoord.','Спочатку введи відповідь.','اكتب إجابتك أولًا.','Type your answer first.'),
};
extendUI(ui);
const key='taaient-v1';let storageOK=true;let saved={lang:'uk',best:{}};
try{const old=JSON.parse(localStorage.getItem(key)||'null');if(old&&languages.some(x=>x[0]===old.lang))saved={lang:old.lang,best:old.best||{}};}catch{storageOK=false;}
const state={view:'welcome',lesson:0,tab:'explain',page:0,idx:0,answers:[],order:[],options:[],answered:false,result:false,feedback:'',correct:false};
const view=document.querySelector('#view'), langSelect=document.querySelector('#lang');
langSelect.innerHTML=languages.map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('');
let voices=[]; const synth=window.speechSynthesis;
if(synth){const refresh=()=>voices=synth.getVoices();refresh();synth.addEventListener('voiceschanged',refresh);}
const T=x=>typeof x==='string'?x:(x[saved.lang]||x.nl);
const U=k=>T(ui[k]);
const glossFor=word=>saved.lang==='nl'?'':(gloss[word]||[])[['uk','ar','en'].indexOf(saved.lang)]||((typeof extraGloss!=='undefined'&&extraGloss[word])?extraGloss[word][saved.lang]||'':'');
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const tr=x=>saved.lang==='nl'?'':`<div class="translation" lang="${saved.lang}" dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(T(x))}</div>`;
const text=(x)=>esc(T(x));
function save(){try{localStorage.setItem(key,JSON.stringify(saved));}catch{storageOK=false;}}
function completed(){return lessons.filter((_,i)=>(saved.best[i]||0)>=80).length}
let alphabetAudio=null, audioGeneration=0;
function stop(){audioGeneration++;if(alphabetAudio){alphabetAudio.pause();alphabetAudio.onended=null;alphabetAudio.onerror=null;alphabetAudio=null}if(synth)synth.cancel()}
const recordingErrors={nl:'Opname niet beschikbaar. Probeer het later opnieuw.',uk:'Запис недоступний. Спробуй пізніше.',ar:'التسجيل غير متاح. حاول مرة أخرى لاحقًا.',en:'Recording unavailable. Try again later.',pl:'Nagranie niedostępne. Spróbuj później.',tr:'Kayıt kullanılamıyor. Daha sonra tekrar dene.',so:'Codka lama heli karo. Mar kale isku day.',ti:'ድምጺ ኣይርከብን። ጸኒሕካ ፈትን።',prs:'صدا در دسترس نیست. بعداً کوشش کن.',fa:'ضبط در دسترس نیست. بعداً دوباره تلاش کن.',es:'Grabación no disponible. Inténtalo más tarde.',ary:'التسجيل ما متاحش. عاود جرّب من بعد.',da:'Optagelsen er ikke tilgængelig. Prøv igen senere.'};
function recordedAudioError(){const el=document.querySelector('.audio-note');if(el){el.textContent=recordingErrors[saved.lang]||recordingErrors.en;el.classList.add('show')}}
function recordedSource(message){if(/^@letter:[A-Z]$/.test(message))return 'assets/alphabet/'+message.slice(-1)+'.mp3';const key=message.trim().toLowerCase().replace(/[.!?]+$/,'');return wordAudio[key]?.src||null}
function playItems(items,slow=false){
 stop();const generation=audioGeneration;const player=new Audio();alphabetAudio=player;let index=0,failed=false;
 const error=()=>{if(generation!==audioGeneration||failed)return;failed=true;player.pause();recordedAudioError()};
 const next=()=>{if(generation!==audioGeneration||failed)return;
  if(index>=items.length){alphabetAudio=null;return}
  const message=items[index++],src=recordedSource(message);
  if(src){player.onended=next;player.onerror=error;player.src=src;player.playbackRate=slow?.72:1;player.preservesPitch=true;player.play().catch(error);return}
  // Only lesson-specific full sentences without a verified human recording use TTS.
  if(!synth){voiceError();return}
  const voice=synth.getVoices().find(v=>v.lang.toLowerCase().replace('_','-')==='nl-nl')||synth.getVoices().find(v=>/^nl[-_]/i.test(v.lang)||v.lang==='nl');
  if(!voice){voiceError();return}
  const utterance=new SpeechSynthesisUtterance(message);utterance.lang='nl-NL';utterance.voice=voice;utterance.rate=slow?.65:.92;
  utterance.onend=next;utterance.onerror=e=>{if(generation===audioGeneration&&!['interrupted','canceled'].includes(e.error))voiceError()};synth.speak(utterance);
 };next()
}
function speak(message,slow=false){if(message.startsWith('@list:')){try{playItems(JSON.parse(message.slice(6)),slow)}catch{recordedAudioError()}return}
 if(/^@letter:[A-Z](?:\. @letter:[A-Z])*$/.test(message)){playItems([...message.matchAll(/@letter:([A-Z])/g)].map(m=>'@letter:'+m[1]),slow);return}
 playItems([message],slow)
}
function voiceError(){const el=document.querySelector('.audio-note');if(el){el.textContent=U('voiceError');el.classList.add('show')}else showDialog(U('help'),U('voiceError'))}
function action(label,fn,cls='secondary',extra=''){return `<button class="${cls}" data-action="${fn}" ${extra}>${esc(label)}</button>`}
const dual=(label)=>saved.lang==='nl'?label.nl:`${label.nl} · ${T(label)}`;
function audioBtn(word,slow=false){const message=Array.isArray(word)?'@list:'+JSON.stringify(word):word;return `<button class="audio" data-say="${esc(message)}" ${slow?'data-slow="1"':''}>▶ ${esc(U(slow?'slow':'listen'))}</button>`}
function audioNote(){return '<div class="audio-note" role="status"></div>'}
function go(name){stop();state.view=name;render()}
function setLang(lang){if(!languages.some(x=>x[0]===lang))return;saved.lang=lang;save();langSelect.value=lang;if(state.answered && !state.result && state.tab!=='explain' && state.order[state.idx])state.feedback=state.correct?U('good'):U('bad')+' '+state.order[state.idx].correct;render()}
function shuffle(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function beginLesson(i){state.lesson=i;state.tab='explain';state.page=0;state.view='lesson';state.result=false;stop();render()}
function startTab(tab){stop();state.tab=tab;state.page=0;state.idx=0;state.answers=[];state.result=false;state.answered=false;state.feedback='';if(tab!=='explain'){const all=lessons[state.lesson].q;state.order=tab==='test'?shuffle(all):[...all];setQuestion()}render()}
function setQuestion(){state.answered=false;state.feedback='';state.correct=false;const q=state.order[state.idx];state.options=q.type==='choice'?shuffle([q.correct,...q.others]):[];state.selected=''}
function showDialog(title,desc,reset=false){const content=document.querySelector('#dialogcontent');content.innerHTML=`<h2>${esc(title)}</h2><p dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(desc)}</p>${reset?action(U('reset'),'reset','secondary'):''}`;document.querySelector('#dialog').showModal()}
function languageDialog(){const content=document.querySelector('#dialogcontent');content.innerHTML='<h2>🌐 '+esc(U('select'))+'</h2><div class="language-grid">'+languages.map(([id,name])=>'<button class="'+(id===saved.lang?'selected':'')+'" data-lang="'+id+'">'+esc(name)+'</button>').join('')+'</div>';document.querySelector('#dialog').showModal()}
function progress(){let n=completed();return `<div class="progressbox">${n}/10 ${esc(U('completed'))}<div class="meter" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="10"><i style="width:${n*10}%"></i></div></div>`}
function welcome(){return `<div class="hero"><div class="hero-art"><img src="assets/saam.png" alt="De groene robot sAAm"></div><div class="hero-copy"><p class="kicker">${esc(U('select'))}</p><div class="language-grid">${languages.map(([id,name])=>`<button class="${saved.lang===id?'selected':''}" data-lang="${id}" aria-pressed="${saved.lang===id}">${name}</button>`).join('')}</div><h1>Hallo! Ik ben sAAm.</h1><p>Jouw taalmaatje. Samen leren we Nederlands.</p>${tr(ui.welcometext)}${action('▶ '+U('start'),'menu','primary lime')}</div></div>`}
function menu(){return `<div class="menu"><div class="sectionhead"><div><h1>${esc(U('modules'))}</h1><p>${esc(U('menudesc'))}</p></div>${action('🌐 '+languages.find(x=>x[0]===saved.lang)[1],'languages','secondary language-menu')} ${progress()}</div><div class="modules">${modules.map(([emoji,title],i)=>`<button class="module ${i===0?'active':''}" data-module="${i}"><span class="topline"><span class="num">${String(i+1).padStart(2,'0')}</span><span class="emoji">${emoji}</span></span><strong>${esc(title.nl)}</strong>${saved.lang==='nl'?'':`<small dir="${rtl(saved.lang)?'rtl':'ltr'}">${text(title)}</small>`}<span class="soon">${i===0?'10 '+esc(U('lessons'))+' · '+completed()+'/10':esc(U('soon'))}</span></button>`).join('')}</div></div>`}
function lessonPage(){const l=lessons[state.lesson], n=state.lesson+1;return `<div class="lessonlayout"><aside class="sidebar"><button class="back" data-action="menu">‹ ${esc(U('modulemenu'))}</button><h2>01 · ${text(modules[0][1])}</h2>${lessons.map((x,i)=>`<button class="lessonlink ${state.lesson===i?'active':''}" data-lesson="${i}" title="${text(x.title)}" ${state.lesson===i?'aria-current="page"':''}><span>${(saved.best[i]||0)>=80?'✓ ':''}${String(i+1).padStart(2,'0')}</span><b class="lessonlabel">${text(x.title)}</b></button>`).join('')}</aside><section class="mainlesson"><div class="lessonheading"><div><h1>01.${String(n).padStart(2,'0')} · ${esc(l.title.nl)}</h1>${saved.lang==='nl'?'':`<small dir="${rtl(saved.lang)?'rtl':'ltr'}">${text(l.title)}</small>`}</div>${saved.best[state.lesson]!==undefined?`<span class="pill">${esc(U('best'))}: ${saved.best[state.lesson]}%</span>`:''}</div><div class="tabs">${['explain','practice','test'].map(id=>`<button data-tab="${id}" class="tab ${state.tab===id?'current':''}" aria-pressed="${state.tab===id}">${esc(U(id))}</button>`).join('')}</div>${state.tab==='explain'?explain(l):state.result?results():question()}</section></div>`}
function explain(l){let p=l.pages[state.page];let last=state.page>=l.pages.length-1;return `<article class="lessoncard"><h2>${esc(p.title)}</h2><p>${esc(p.desc.nl)}</p>${tr(p.desc)}<div class="samples" data-count="${p.samples.length}" ${state.lesson===1||state.lesson===2?'data-large-letters="true"':''}>${p.samples.map(x=>`<button class="sample" data-say="${esc(x.say)}" aria-label="${esc(x.word+' – '+U('listen'))}"><span class="sample-word ${x.word.length>12?'sample-long':''}">${esc(x.word)}</span>${x.hint?`<small class="${/\p{Extended_Pictographic}/u.test(x.hint)?'sample-picture':'sample-hint'}">${esc(x.hint)}</small>`:''}${glossFor(x.word)?`<small class="sample-gloss" dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(glossFor(x.word))}</small>`:''}</button>`).join('')}</div><div class="listenrow">${audioBtn(p.samples.map(x=>x.say))}${audioBtn(p.samples.map(x=>x.say),true)}<span class="translation" style="align-self:center;background:none;border:0;padding:0;font-size:11px">${esc(U('repeat'))}</span></div>${state.lesson===1?'<a class="audio-source" href="https://commons.wikimedia.org/wiki/File:Nl-Dutch_alphabet.ogg" target="_blank" rel="noopener noreferrer">Audio: Jcwf · CC BY-SA 4.0</a>':p.samples.some(x=>recordedSource(x.say))?'<a class="audio-source" href="assets/words/BRONNEN.txt" target="_blank" rel="noopener noreferrer">Audio: Wikimedia Commons · CC BY-SA</a>':''}${audioNote()}</article><div class="nav">${action('‹ '+U('back'),'prev','secondary',state.page===0?'disabled':'')}<span class="counter">${esc(U('page'))} ${state.page+1}/${l.pages.length}</span>${action((last?U('startpractice'):U('next'))+' ›',last?'practice':'nextpage','primary')}</div>`}
function question(){let q=state.order[state.idx];const last=state.idx===state.order.length-1;let feedback=state.answered?`<div class="feedback ${state.correct?'':'bad'}" role="status">${esc(state.feedback)}</div>`:'<div class="feedback" id="feedback" role="status"></div>';return `<article class="lessoncard"><h2 dir="${rtl(saved.lang)?'rtl':'ltr'}">${text(q.question)}</h2>${q.prompt?`<div class="prompt" dir="ltr">${esc(q.prompt)}</div>`:''}${q.audio?`<div class="listenrow">${audioBtn(q.audio)}${audioBtn(q.audio,true)}</div>`:''}${q.type==='choice'?`<div class="choicegrid">${state.options.map(o=>`<button class="choice ${state.answered&&o===q.correct?'correct':state.answered&&o===state.selected?'wrong':''}" data-answer="${esc(o)}" ${state.answered?'disabled':''}>${esc(o)}</button>`).join('')}</div>`:`<form class="inputanswer"><input dir="ltr" spellcheck="false" autocomplete="off" placeholder="${esc(U('answer'))}" aria-label="${esc(U('answer'))}" ${state.answered?'disabled':''} value="${esc(state.selected)}"><button class="primary" type="submit" ${state.answered?'disabled':''}>${esc(U('check'))}</button></form>`}${feedback}${audioNote()}</article><div class="nav">${action('‹ '+U('explain'),'explain')}<span class="counter">${esc(U('question'))} ${state.idx+1}/${state.order.length}</span>${action(U(last?'check':'next')+' ›','nextquestion','primary',state.answered?'':'disabled')}</div>`}
function submitAnswer(a){if(state.answered)return;const q=state.order[state.idx];if(!a.trim()){document.querySelector('#feedback').textContent=U('notempty');return}const normal=v=>v.trim().normalize('NFC').replace(/\s+/g,' ');state.selected=a;state.correct=q.type==='choice'?a===q.correct:normal(a)===normal(q.correct);state.answers.push(state.correct);state.feedback=state.correct?U('good'):U('bad')+' '+q.correct;state.answered=true;render()}
function nextQuestion(){if(!state.answered)return;if(state.idx+1<state.order.length){state.idx++;setQuestion();render()}else{state.result=true;if(state.tab==='test'){const score=Math.round(state.answers.filter(Boolean).length/state.order.length*100);saved.best[state.lesson]=Math.max(saved.best[state.lesson]||0,score);save()}render()}}
function results(){let count=state.answers.filter(Boolean).length,total=state.order.length,score=Math.round(count/total*100),pass=score>=80,testing=state.tab==='test';return `<article class="lessoncard result"><h2>${esc(U(testing?'testDone':'practiceDone'))}</h2><div class="score">${score}%</div><p>${count}/${total} ${esc(U('correct'))}</p><p dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(U(!testing?'practiceMsg':pass?(state.lesson===9?'moduleDone':'pass'):'fail'))}</p><div class="listenrow">${action(U('retry'),'practice')}${action(U(!testing||!pass?'starttest':state.lesson===9?'modulemenu':'nextLesson'),!testing||!pass?'test':state.lesson===9?'menu':'nextlesson','primary')}</div></article><div class="nav">${action('‹ '+U('modulemenu'),'menu')}<span class="counter">${completed()}/10 ${esc(U('completed'))}</span></div>`}
function render(){document.documentElement.lang=saved.lang;langSelect.value=saved.lang;view.innerHTML=state.view==='welcome'?welcome():state.view==='menu'?menu():lessonPage();document.querySelector('#status').textContent=(storageOK?U('local'):U('noStorage'))+' · '+completed()+'/10';document.querySelector('#help').setAttribute('aria-label',U('help'));}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.lang){setLang(b.dataset.lang);if(document.querySelector('#dialog').open)document.querySelector('#dialog').close();return}if(b.dataset.module!==undefined){let i=+b.dataset.module;if(i===0){beginLesson(lessons.findIndex((_,j)=>(saved.best[j]||0)<80)===-1?0:lessons.findIndex((_,j)=>(saved.best[j]||0)<80))}else showDialog(modules[i][1].nl,U('unavailable'));return}if(b.dataset.lesson!==undefined){beginLesson(+b.dataset.lesson);return}if(b.dataset.tab){startTab(b.dataset.tab);return}if(b.dataset.say!==undefined){speak(b.dataset.say,!!b.dataset.slow);return}if(b.dataset.answer!==undefined){submitAnswer(b.dataset.answer);return}
switch(b.dataset.action){case'languages':languageDialog();break;case'menu':go('menu');break;case'nextpage':state.page++;render();break;case'prev':state.page--;render();break;case'practice':startTab('practice');break;case'explain':startTab('explain');break;case'test':startTab('test');break;case'nextquestion':nextQuestion();break;case'nextlesson':beginLesson(Math.min(9,state.lesson+1));break;case'reset':if(confirm(U('confirm'))){saved.best={};save();document.querySelector('#dialog').close();go('menu')}break}}
);
document.addEventListener('submit',e=>{if(e.target.matches('.inputanswer')){e.preventDefault();submitAnswer(e.target.querySelector('input').value)}});
langSelect.addEventListener('change',()=>setLang(langSelect.value));document.querySelector('#home').addEventListener('click',()=>go('welcome'));document.querySelector('#help').addEventListener('click',()=>showDialog(U('help'),U('helpDesc'),true));document.querySelector('#closeDialog').addEventListener('click',()=>document.querySelector('#dialog').close());render();
