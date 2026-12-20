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
ui.helpDesc=M('Kies een taal, lees, oefen en maak de toets. Je voortgang blijft in deze browser. Alleen lokale menselijke opnames spelen af. 🔇 betekent dat de opname ontbreekt; luistervragen zonder opname worden overgeslagen.|Обери мову, читай, тренуйся й виконай тест. Прогрес зберігається в браузері. 🔇 означає, що локального запису немає; такі запитання пропускаються.|اختر لغة واقرأ وتدرب وأجر الاختبار. يحفظ التقدم في المتصفح. 🔇 يعني غياب تسجيل محلي؛ يتم تجاوز أسئلة الاستماع هذه.|Choose a language, read, practise and take the test. Progress stays in this browser. 🔇 means a local human recording is missing; those listening questions are skipped.|Wybierz język, czytaj, ćwicz i zrób test. Postęp zostaje w przeglądarce. 🔇 oznacza brak lokalnego nagrania; takie pytania są pomijane.|Dil seç, oku, çalış ve test yap. İlerleme tarayıcıda kalır. 🔇 yerel kayıt yok demektir; bu dinleme soruları atlanır.|Dooro luqad, akhri, ku celceli oo imtixaan samee. Horumarka browser-ka ayuu ku kaydsan yahay. 🔇 cod maxalli ah ma jiro; su’aalahaas waa la dhaafaa.|ቋንቋ ምረጽ፣ ኣንብብ፣ ተለማመድ፣ ፈተና ግበር። ውጽኢት ኣብ ብራውዘር ይቕመጥ። 🔇 ድምጺ የለን።|زبان را انتخاب کن، بخوان، تمرین و آزمون بده. پیشرفت در مرورگر ذخیره می‌شود. 🔇 یعنی صدای محلی موجود نیست؛ این سوال‌ها رد می‌شوند.|زبان را انتخاب کن، بخوان، تمرین و آزمون بده. پیشرفت در مرورگر ذخیره می‌شود. 🔇 یعنی ضبط محلی موجود نیست؛ این سؤال‌ها رد می‌شوند.|Elige un idioma, lee, practica y haz la prueba. El progreso queda en el navegador. 🔇 significa que falta la grabación local; se omiten esas preguntas.|اختار اللغة وقرا وتدرب ودير الاختبار. التقدم كيبقى فالمتصفح. 🔇 ما كاينش تسجيل محلي؛ كندوزو هاد الأسئلة.|Vælg sprog, læs, øv og tag testen. Fremskridt gemmes i browseren. 🔇 betyder, at en lokal optagelse mangler; de lytteopgaver springes over.');
const key='taaient-v1';let storageOK=true;let saved={lang:'uk',best:{}};
try{const old=JSON.parse(localStorage.getItem(key)||'null');if(old&&languages.some(x=>x[0]===old.lang))saved={lang:old.lang,best:old.best||{}};}catch{storageOK=false;}
const state={view:'welcome',module:0,lesson:0,tab:'explain',page:0,idx:0,answers:[],order:[],options:[],wordOrder:[],chosenTokens:[],answered:false,result:false,feedback:'',correct:false};
const view=document.querySelector('#view'), langSelect=document.querySelector('#lang');
langSelect.innerHTML=languages.map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('');
const T=x=>typeof x==='string'?x:(x[saved.lang]||x.nl);
const U=k=>T(ui[k]);
const originalGlossFor=word=>saved.lang==='nl'?'':(state.module===2?m3Gloss[word]?.[saved.lang]||'':null)||(state.module===1?m2Gloss[word.toLowerCase().replace(/[.!?…]+$/,'').trim()]?.[saved.lang]||'':null)||(gloss[word]||[])[['uk','ar','en'].indexOf(saved.lang)]||((typeof extraGloss!=='undefined'&&extraGloss[word])?extraGloss[word][saved.lang]||'':'');
const glossFor=word=>{
 if(saved.lang==='nl')return '';
 if(state.module<3)return originalGlossFor(word);
 const k=word.toLowerCase().trim().replace(/[.!?]+$/,'');
 return extendedGloss[k]?.[saved.lang]||m2Gloss[k]?.[saved.lang]||m3Gloss[k]?.[saved.lang]||originalGlossFor(word)|| (englishExtraGloss[word.toLowerCase()] ? (saved.lang==='en'?'':'EN · ')+englishExtraGloss[word.toLowerCase()] : '');
};
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const tr=x=>saved.lang==='nl'?'':`<div class="translation" lang="${saved.lang}" dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(T(x))}</div>`;
const text=(x)=>esc(T(x));
function save(){try{localStorage.setItem(key,JSON.stringify(saved));}catch{storageOK=false;}}
const lessonSets=[lessons,M2,M3,...M4to15];
const activeLessons=()=>lessonSets[state.module];
const scoreKey=(m,i)=>m===0?String(i):'m'+(m+1)+'-'+i;
function bestScore(m,i){return saved.best[scoreKey(m,i)]}
function completed(m=state.module){return lessonSets[m].filter((_,i)=>(bestScore(m,i)||0)>=80).length}
function overall(){return lessonSets.reduce((n,_,i)=>n+completed(i),0)}
const totalLessons=()=>lessonSets.reduce((n,l)=>n+l.length,0);
function lastLesson(){return state.lesson===activeLessons().length-1}
function openModule(m){if(!lessonSets[m])return;state.module=m;let i=activeLessons().findIndex((_,j)=>(bestScore(m,j)||0)<80);beginLesson(i<0?0:i)}
let alphabetAudio=null, audioGeneration=0, audioVolumeChain=null, activeUtterance=null;
const speechEngine=window.speechSynthesis;
function selectedDutchVoice(){
 if(!speechEngine||typeof SpeechSynthesisUtterance!=='function'||typeof approvedSpeechVoice==='undefined')return null;
 return speechEngine.getVoices().find(v=>v.voiceURI===approvedSpeechVoice.uri&&v.lang.toLowerCase()===approvedSpeechVoice.lang.toLowerCase())||speechEngine.getVoices().find(v=>v.name===approvedSpeechVoice.name&&v.lang.toLowerCase()===approvedSpeechVoice.lang.toLowerCase())||null;
}
function speechKey(message){return /^@letter:[A-Z]$/.test(message)?message:message.trim().toLowerCase().replace(/[.!?]+$/,'');}
function speechEntry(message){return typeof approvedSpeech!=='undefined'&&typeof message==='string'&&Object.hasOwn(approvedSpeech,speechKey(message))?approvedSpeech[speechKey(message)]:null;}
function releaseMP3(){if(alphabetAudio){alphabetAudio.pause();alphabetAudio.onended=null;alphabetAudio.onerror=null;alphabetAudio=null}if(audioVolumeChain){audioVolumeChain.close();audioVolumeChain=null}}

function stop(){audioGeneration++;if(activeUtterance){activeUtterance.onend=null;activeUtterance.onerror=null;activeUtterance=null;speechEngine?.cancel()}releaseMP3()}
const recordingErrors={nl:'Opname niet beschikbaar. Probeer het later opnieuw.',uk:'Запис недоступний. Спробуй пізніше.',ar:'التسجيل غير متاح. حاول مرة أخرى لاحقًا.',en:'Recording unavailable. Try again later.',pl:'Nagranie niedostępne. Spróbuj później.',tr:'Kayıt kullanılamıyor. Daha sonra tekrar dene.',so:'Codka lama heli karo. Mar kale isku day.',ti:'ድምጺ ኣይርከብን። ጸኒሕካ ፈትን።',prs:'صدا در دسترس نیست. بعداً کوشش کن.',fa:'ضبط در دسترس نیست. بعداً دوباره تلاش کن.',es:'Grabación no disponible. Inténtalo más tarde.',ary:'التسجيل ما متاحش. عاود جرّب من بعد.',da:'Optagelsen er ikke tilgængelig. Prøv igen senere.'};
function recordedAudioError(){const el=document.querySelector('.audio-note');if(el){el.textContent=recordingErrors[saved.lang]||recordingErrors.en;el.classList.add('show')}}
function recordedSource(message){
 if(typeof message!=='string')return null;
 if(/^@letter:[A-Z]$/.test(message))return 'assets/alphabet/'+message.slice(-1)+'.mp3';
 const key=message.trim().toLowerCase().replace(/[.!?]+$/,'');
 const src=wordAudio[key]?.src;
 return typeof src==='string' && src.startsWith('assets/') ? src : null;
}
function audioItems(message){
 if(Array.isArray(message))return message.flatMap(audioItems);
 if(typeof message!=='string'||!message)return [];
 if(message.startsWith('@list:')){try{return audioItems(JSON.parse(message.slice(6)))}catch{return []}}
 if(/^@letter:[A-Z](?:\. @letter:[A-Z])*$/.test(message))return [...message.matchAll(/@letter:([A-Z])/g)].map(m=>'@letter:'+m[1]);
 return [message];
}
// A fragment is available with the approved voice, or with an existing local fallback.
function hasLocalAudio(message){const items=audioItems(message),voice=selectedDutchVoice();return items.length>0&&items.every(x=>!!(voice&&speechEntry(x))||!!recordedSource(x));}
function playItems(items,slow=false){
 stop();const generation=audioGeneration;const voice=selectedDutchVoice();const playable=audioItems(items).filter(x=>voice&&speechEntry(x)||recordedSource(x));
 if(!playable.length){recordedAudioError();return}
 let index=0,failed=false;
 const alive=()=>generation===audioGeneration&&!failed;
 const error=()=>{if(!alive())return;failed=true;stop();recordedAudioError()};
 function fallback(message){
  if(!alive())return;
  const path=recordedSource(message);if(!path){error();return}
  releaseMP3();const player=new Audio();alphabetAudio=player;
  audioVolumeChain=typeof taalentVolumeChain==='function'?taalentVolumeChain(player):null;
  audioVolumeChain?.set(path);player.src=path;player.playbackRate=slow?.72:1;player.preservesPitch=true;
  player.onended=()=>{if(alive()){releaseMP3();next()}};player.onerror=error;player.play().catch(error);
 }
 function next(){
  if(!alive())return;
  if(index>=playable.length){stop();return}
  const message=playable[index++],entry=speechEntry(message);
  if(!voice||!entry){fallback(message);return}
  try{
   const u=new SpeechSynthesisUtterance(entry.text);activeUtterance=u;u.voice=voice;u.lang=voice.lang;u.rate=entry.rate*(slow?.72:1);u.pitch=1;u.volume=1;
   u.onend=()=>{if(!alive()||activeUtterance!==u)return;activeUtterance=null;next()};
   u.onerror=()=>{if(!alive()||activeUtterance!==u)return;activeUtterance=null;fallback(message)};
   speechEngine.speak(u);
  }catch{activeUtterance=null;fallback(message)}
 }
 next();
}
function speak(message,slow=false){if(message.startsWith('@list:')){try{playItems(JSON.parse(message.slice(6)),slow)}catch{recordedAudioError()}return}
 if(/^@letter:[A-Z](?:\. @letter:[A-Z])*$/.test(message)){playItems([...message.matchAll(/@letter:([A-Z])/g)].map(m=>'@letter:'+m[1]),slow);return}
 playItems([message],slow)
}
function action(label,fn,cls='secondary',extra=''){return `<button class="${cls}" data-action="${fn}" ${extra}>${esc(label)}</button>`}
const dual=(label)=>saved.lang==='nl'?label.nl:`${label.nl} · ${T(label)}`;
function audioBtn(word,slow=false){
 const all=audioItems(word), available=all.filter(x=>hasLocalAudio(x));
 const message='@list:'+JSON.stringify(available);
 return `<button class="audio" data-say="${esc(message)}" ${slow?'data-slow="1"':''} ${!available.length?'disabled':''} title="${esc(!available.length?recordingErrors[saved.lang]:U(slow?'slow':'listen'))}">▶ ${esc(U(slow?'slow':'listen'))}${available.length!==all.length?' · '+available.length+'/'+all.length:''}</button>`;
}
function audioNote(){return '<div class="audio-note" role="status"></div>'}
function go(name){stop();state.view=name;render()}
function setLang(lang){if(!languages.some(x=>x[0]===lang))return;saved.lang=lang;save();langSelect.value=lang;if(state.answered && !state.result && state.tab!=='explain' && state.order[state.idx])state.feedback=state.correct?U('good'):U('bad')+' '+state.order[state.idx].correct;render()}
function shuffle(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function beginLesson(i){state.lesson=i;state.tab='explain';state.page=0;state.view='lesson';state.result=false;stop();render()}
function startTab(tab){stop();state.tab=tab;state.page=0;state.idx=0;state.answers=[];state.result=false;state.answered=false;state.feedback='';if(tab!=='explain'){const raw=activeLessons()[state.lesson].q;let all=raw.filter(q=>!q.audio||hasLocalAudio(q.audio));if(!all.length)all=raw.map(q=>write(Q.copy,q.correct,q.correct));state.order=tab==='test'?shuffle(all):[...all];setQuestion()}render()}
function setQuestion(){state.answered=false;state.feedback='';state.correct=false;const q=state.order[state.idx];state.options=q.type==='choice'?shuffle([q.correct,...q.others]):[];state.wordOrder=q.type==='order'?shuffle(q.tokens.map((_,i)=>i)):[];if(q.type==='order'&&state.wordOrder.every((v,i)=>v===i))state.wordOrder.push(state.wordOrder.shift());state.chosenTokens=[];state.selected=''}
function showDialog(title,desc,reset=false){const content=document.querySelector('#dialogcontent');content.innerHTML=`<h2>${esc(title)}</h2><p dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(desc)}</p>${reset?action(U('reset'),'reset','secondary'):''}`;document.querySelector('#dialog').showModal()}
function languageDialog(){const content=document.querySelector('#dialogcontent');content.innerHTML='<h2>🌐 '+esc(U('select'))+'</h2><div class="language-grid">'+languages.map(([id,name])=>'<button class="'+(id===saved.lang?'selected':'')+'" data-lang="'+id+'">'+esc(name)+'</button>').join('')+'</div>';document.querySelector('#dialog').showModal()}
function progress(){let n=overall(),total=totalLessons();return `<div class="progressbox">${n}/${total} ${esc(U('completed'))}<div class="meter" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${total}"><i style="width:${n/total*100}%"></i></div></div>`}
function welcome(){return `<div class="hero"><div class="hero-art"><img src="assets/saam.png" alt="De groene robot sAAm"></div><div class="hero-copy"><p class="kicker">${esc(U('select'))}</p><div class="language-grid">${languages.map(([id,name])=>`<button class="${saved.lang===id?'selected':''}" data-lang="${id}" aria-pressed="${saved.lang===id}">${name}</button>`).join('')}</div><h1>Hallo! Ik ben sAAm.</h1><p>Jouw taalmaatje. Samen leren we Nederlands.</p>${tr(ui.welcometext)}${action('▶ '+U('start'),'menu','primary lime')}</div></div>`}
function menu(){return `<div class="menu"><div class="sectionhead"><div><h1>${esc(U('modules'))}</h1><p>${esc(U('menudesc'))}</p></div>${action('🌐 '+languages.find(x=>x[0]===saved.lang)[1],'languages','secondary language-menu')} ${progress()}</div><div class="modules">${modules.map(([emoji,title],i)=>`<button class="module ${i<lessonSets.length?'active':''}" data-module="${i}"><span class="topline"><span class="num">${String(i+1).padStart(2,'0')}</span><span class="emoji">${emoji}</span></span><strong>${esc(title.nl)}</strong>${saved.lang==='nl'?'':`<small dir="${rtl(saved.lang)?'rtl':'ltr'}">${text(title)}</small>`}<span class="soon">${i<lessonSets.length?lessonSets[i].length+' '+esc(U('lessons'))+' · '+completed(i)+'/'+lessonSets[i].length:esc(U('soon'))}</span></button>`).join('')}</div></div>`}
function lessonPage(){const l=activeLessons()[state.lesson], n=state.lesson+1, num=String(state.module+1).padStart(2,'0');return `<div class="lessonlayout ${state.module===1?'module2':state.module===2?'module3':state.module>2?'extended-module':''}"><aside class="sidebar"><button class="back" data-action="menu">‹ ${esc(U('modulemenu'))}</button><h2>${num} · ${text(modules[state.module][1])}</h2>${activeLessons().map((x,i)=>`<button class="lessonlink ${state.lesson===i?'active':''}" data-lesson="${i}" title="${text(x.title)}" ${state.lesson===i?'aria-current="page"':''}><span>${(bestScore(state.module,i)||0)>=80?'✓ ':''}${String(i+1).padStart(2,'0')}</span><b class="lessonlabel">${text(x.title)}</b></button>`).join('')}</aside><section class="mainlesson"><div class="lessonheading"><div><h1>${num}.${String(n).padStart(2,'0')} · ${esc(l.title.nl)}</h1>${saved.lang==='nl'||!l.title[saved.lang]?'':`<small dir="${rtl(saved.lang)?'rtl':'ltr'}">${text(l.title)}</small>`}</div>${bestScore(state.module,state.lesson)!==undefined?`<span class="pill">${esc(U('best'))}: ${bestScore(state.module,state.lesson)}%</span>`:''}</div><div class="tabs">${['explain','practice','test'].map(id=>`<button data-tab="${id}" class="tab ${state.tab===id?'current':''}" aria-pressed="${state.tab===id}">${esc(U(id))}</button>`).join('')}</div>${state.tab==='explain'?explain(l):state.result?results():question()}</section></div>`}
function visualMarkup(value){
 if(typeof value!=='string')return '';
 if(value.startsWith('@number:')){let n=Number(value.slice(8));if(Number.isInteger(n)&&n>=0&&n<=100)return '<span class="number-visual">'+n+'</span>'}
 if(value.startsWith('@color:')){const color=value.slice(7);if(Object.hasOwn(M3colors,color))return '<span class="color-visual" role="img" aria-label="'+esc(color)+'" style="--swatch:'+M3colors[color]+'"></span>'}
 if(value.startsWith('@shape:')){const shape=value.slice(7);if(M3shapes.includes(shape))return '<span class="shape-wrap" role="img" aria-label="'+esc(shape)+'"><span class="shape-visual shape-'+shape+'"></span></span>'}
 if(value.startsWith('@dots:')){const n=Number(value.slice(6));if(Number.isInteger(n)&&n>=0&&n<=10)return '<span class="dot-visual" role="img" aria-label="'+n+'">'+Array.from({length:n},()=>'<i></i>').join('')+'</span>'}
 return esc(value);
}
function explain(l){
 const p=l.pages[state.page], last=state.page>=l.pages.length-1;
 if(p.dialogue)return dialoguePage(l,p,last);
 const requested=p.samples.map(x=>x.say).filter(Boolean), playable=requested.filter(x=>hasLocalAudio(x));
 const samples=p.samples.map((x,i)=>{
  const available=x.say&&hasLocalAudio(x.say), tag=available?'button':'div';
  const picture=x.hint&&x.hint.startsWith('@')?visualMarkup(x.hint):x.hint?`<small class="${/[\p{Extended_Pictographic}\p{Regional_Indicator}]/u.test(x.hint)?'sample-picture':'sample-hint'}">${esc(x.hint)}</small>`:'';
  const role=state.module===1&&state.lesson===6?`<span class="sample-role">${(state.page===0?['sAAm','sAAm','Jij','sAAm']:['sAAm','Jij','Jij','sAAm'])[i]||''}</span>`:'';
  const word=`<span class="sample-word ${x.word.length>12?'sample-long':''}">${esc(x.word)}</span>`;
  const meaning=state.module>=3?extendedMeaning(x.word,x.english):null;
  const gloss=saved.lang==='nl'?'':(meaning?.[saved.lang]||glossFor(x.word)||(meaning?.en?(saved.lang==='en'?'':'EN · ')+meaning.en:''));
  return `<${tag} class="sample ${available?'':'sample-static'}" ${available?`data-say="${esc(x.say)}" aria-label="${esc(x.word+' – '+U('listen'))}"`:''}>${role}${state.module>=3?picture+word:word+picture}${gloss?`<small class="sample-gloss" dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(gloss)}</small>`:''}${x.say?`<span class="audio-indicator ${available?'':'unavailable'}" title="${esc(available?U('listen'):recordingErrors[saved.lang])}" aria-label="${esc(available?U('listen'):recordingErrors[saved.lang])}">${available?'▶':'🔇'}</span>`:''}</${tag}>`;
 }).join('');
 return `<article class="lessoncard ${p.practical?'practical-card':''}"><h2>${esc(p.title)}</h2><p>${esc(p.desc.nl)}</p>${tr(p.desc)}<div class="samples" data-count="${p.samples.length}" ${state.module===0&&(state.lesson===1||state.lesson===2)?'data-large-letters="true"':''}>${samples}</div><div class="listenrow">${audioBtn(requested)}${audioBtn(requested,true)}${requested.length>playable.length?`<span class="audio-status" title="${esc(recordingErrors[saved.lang])}">🔇 ${requested.length-playable.length}/${requested.length}</span>`:''}${state.module===0&&state.lesson===1?'<a class="audio-source" href="https://commons.wikimedia.org/wiki/File:Nl-Dutch_alphabet.ogg" target="_blank" rel="noopener noreferrer">Audio: Jcwf · CC BY-SA 4.0</a>':playable.length?'<a class="audio-source" href="assets/words/BRONNEN.txt" target="_blank" rel="noopener noreferrer">MP3: BRONNEN.txt</a>':''}</div>${audioNote()}</article><div class="nav">${action('‹ '+U('back'),'prev','secondary',state.page===0?'disabled':'')}<span class="counter">${esc(U('page'))} ${state.page+1}/${l.pages.length}</span>${action((last?U('startpractice'):U('next'))+' ›',last?'practice':'nextpage','primary')}</div>`;
}
// A dialogue uses approved speech or a matching local recording.
function dialoguePage(l,p,last){
 const rows=p.dialogue.map(({role,word,say})=>{
  const available=!!say&&hasLocalAudio(say), name=role==='saam'?'sAAm':T(M2roleLabels.you), meaning=glossFor(word);
  return `<div class="roleline ${role==='saam'?'saam-line':'you-line'}"><span class="role-avatar" aria-hidden="true">${role==='saam'?'<img src="assets/saam.png" alt="">':'👤'}</span><div class="role-body"><b>${esc(name)}</b><strong>${esc(word)}</strong>${meaning?`<small dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(meaning)}</small>`:''}</div>${available?`<button class="audio role-audio" data-say="${esc(say)}" aria-label="${esc(U('listen')+': '+word)}">▶</button>`:`<span class="role-silent" aria-label="${esc(recordingErrors[saved.lang])}" title="${esc(recordingErrors[saved.lang])}">🔇</span>`}</div>`;
 }).join('');
 const requested=p.dialogue.map(x=>x.say).filter(x=>x&&hasLocalAudio(x));
 return `<article class="lessoncard dialogue-card"><h2>${esc(p.title)}</h2><p>${esc(p.desc.nl)}</p>${tr(p.desc)}<div class="rolelines">${rows}</div><div class="listenrow">${requested.length?`<a class="audio-source" href="assets/words/BRONNEN.txt" target="_blank" rel="noopener noreferrer">MP3: BRONNEN.txt</a>`:''}</div>${audioNote()}</article><div class="nav">${action('‹ '+U('back'),'prev','secondary',state.page===0?'disabled':'')}<span class="counter">${esc(U('page'))} ${state.page+1}/${l.pages.length}</span>${action((last?U('startpractice'):U('next'))+' ›',last?'practice':'nextpage','primary')}</div>`;
}
const orderLabels={
 empty:M('Tik op de woorden hieronder.|Натискай слова нижче.|اضغط على الكلمات أدناه.|Tap the words below.|Klikaj słowa poniżej.|Aşağıdaki kelimelere dokun.|Taabo erayada hoose.|ኣብ ታሕቲ ዘለዉ ቃላት ጠውቕ።|روی واژه‌های زیر بزن.|روی واژه‌های زیر بزن.|Pulsa las palabras de abajo.|كليكي على الكلمات اللي لتحت.|Tryk på ordene nedenfor.'),
 undo:M('Haal dit woord weg|Вилучити це слово|احذف هذه الكلمة|Remove this word|Usuń to słowo|Bu kelimeyi çıkar|Ka saar eraygan|ነዚ ቃል ኣውጽእ|این واژه را بردار|این واژه را بردار|Quitar esta palabra|حيد هاد الكلمة|Fjern dette ord')
};
function orderAnswer(q){
 const selected=state.chosenTokens.map(i=>`<button class="order-token placed" type="button" data-unword="${i}" aria-label="${esc(T(orderLabels.undo)+': '+q.tokens[i])}" ${state.answered?'disabled':''}>${esc(q.tokens[i])}</button>`).join('');
 const pool=state.wordOrder.map(i=>`<button class="order-token" type="button" data-word="${i}" ${state.answered||state.chosenTokens.includes(i)?'disabled':''}>${esc(q.tokens[i])}</button>`).join('');
 return `<div class="order-exercise"><div class="order-sentence" dir="ltr">${selected||`<span class="order-placeholder" dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(T(orderLabels.empty))}</span>`}</div><div class="order-pool" dir="ltr">${pool}</div><button class="primary order-check" data-action="checkorder" ${state.answered||state.chosenTokens.length!==q.tokens.length?'disabled':''}>${esc(U('check'))}</button></div>`;
}
function question(){let q=state.order[state.idx];const last=state.idx===state.order.length-1;let feedback=state.answered?`<div class="feedback ${state.correct?'':'bad'}" role="status">${esc(state.feedback)}</div>`:'<div class="feedback" id="feedback" role="status"></div>';return `<article class="lessoncard"><h2 dir="${rtl(saved.lang)?'rtl':'ltr'}">${text(q.question)}</h2>${q.prompt?`<div class="prompt ${state.module===1&&state.lesson===6?'dialogue-prompt':q.practical?'practical-prompt':''}" dir="ltr">${state.module===1&&state.lesson===6?'<small>sAAm</small>':''}${visualMarkup(q.prompt)}${q.meaning&&saved.lang!=='nl'?`<small class="question-gloss" dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(q.meaning[saved.lang]||(q.meaning.en?'EN · '+q.meaning.en:''))}</small>`:''}</div>`:''}${q.audio?`<div class="listenrow">${audioBtn(q.audio)}${audioBtn(q.audio,true)}</div>`:''}${q.type==='choice'?`<div class="choicegrid">${state.options.map(o=>`<button class="choice ${state.answered&&o===q.correct?'correct':state.answered&&o===state.selected?'wrong':''}" data-answer="${esc(o)}" ${state.answered?'disabled':''}>${esc(o)}</button>`).join('')}</div>`:q.type==='order'?orderAnswer(q):`<form class="inputanswer"><input dir="ltr" spellcheck="false" autocomplete="off" placeholder="${esc(U('answer'))}" aria-label="${esc(U('answer'))}" ${state.answered?'disabled':''} value="${esc(state.selected)}"><button class="primary" type="submit" ${state.answered?'disabled':''}>${esc(U('check'))}</button></form>`}${feedback}${audioNote()}</article><div class="nav">${action('‹ '+U('explain'),'explain')}<span class="counter">${esc(U('question'))} ${state.idx+1}/${state.order.length}</span>${action(U(last?'check':'next')+' ›','nextquestion','primary',state.answered?'':'disabled')}</div>`}
function submitAnswer(a){if(state.answered)return;const q=state.order[state.idx];if(!a.trim()){document.querySelector('#feedback').textContent=U('notempty');return}const normal=v=>v.trim().normalize('NFC').replace(/\s+/g,' ');state.selected=a;state.correct=q.type==='choice'?a===q.correct:normal(a)===normal(q.correct);state.answers.push(state.correct);state.feedback=state.correct?U('good'):U('bad')+' '+q.correct;state.answered=true;render()}
function nextQuestion(){if(!state.answered)return;if(state.idx+1<state.order.length){state.idx++;setQuestion();render()}else{state.result=true;if(state.tab==='test'){const score=Math.round(state.answers.filter(Boolean).length/state.order.length*100);saved.best[scoreKey(state.module,state.lesson)]=Math.max(bestScore(state.module,state.lesson)||0,score);save()}render()}}
function results(){let count=state.answers.filter(Boolean).length,total=state.order.length,score=Math.round(count/total*100),pass=score>=80,testing=state.tab==='test';return `<article class="lessoncard result"><h2>${esc(U(testing?'testDone':'practiceDone'))}</h2><div class="score">${score}%</div><p>${count}/${total} ${esc(U('correct'))}</p><p dir="${rtl(saved.lang)?'rtl':'ltr'}">${esc(U(!testing?'practiceMsg':pass?(lastLesson()?'moduleDone':'pass'):'fail'))}</p><div class="listenrow">${action(U('retry'),'practice')}${action(U(!testing||!pass?'starttest':lastLesson()?'modulemenu':'nextLesson'),!testing||!pass?'test':lastLesson()?'menu':'nextlesson','primary')}</div></article><div class="nav">${action('‹ '+U('modulemenu'),'menu')}<span class="counter">${completed()}/${activeLessons().length} ${esc(U('completed'))}</span></div>`}
function fitLesson(){
 if(innerWidth<1000)return;
 for(const tile of document.querySelectorAll('.module'))if(tile.scrollHeight>tile.clientHeight+1)tile.classList.add('menu-compact');
 const card=document.querySelector('.lessoncard');if(!card)return;
 for(const c of ['compact-a','compact-b','compact-c']){if(card.scrollHeight<=card.clientHeight+1)break;card.classList.add(c);}
}
window.addEventListener('resize',()=>{document.querySelector('.lessoncard')?.classList.remove('compact-a','compact-b','compact-c');fitLesson()});
function updateVoiceStatus(){const el=document.querySelector('#status');if(el){const voice=selectedDutchVoice();el.textContent=(storageOK?U('local'):U('noStorage'))+' · '+overall()+'/'+totalLessons()+' · '+(voice?'Google NL':'MP3');el.title=voice?'Google Nederlands · docent-goedgekeurde uitspraak':'Google Nederlands niet beschikbaar; bestaande MP3-opnames als reserve / Google Dutch unavailable; using existing recordings';}}
function render(){document.documentElement.lang=saved.lang;langSelect.value=saved.lang;view.innerHTML=state.view==='welcome'?welcome():state.view==='menu'?menu():lessonPage();document.querySelector('#status').textContent=(storageOK?U('local'):U('noStorage'))+' · '+overall()+'/'+(totalLessons());document.querySelector('#help').setAttribute('aria-label',U('help'));updateVoiceStatus();fitLesson();}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.lang){setLang(b.dataset.lang);if(document.querySelector('#dialog').open)document.querySelector('#dialog').close();return}if(b.dataset.module!==undefined){let i=+b.dataset.module;if(i<lessonSets.length){openModule(i)}else showDialog(modules[i][1].nl,U('unavailable'));return}if(b.dataset.lesson!==undefined){beginLesson(+b.dataset.lesson);return}if(b.dataset.tab){startTab(b.dataset.tab);return}if(b.dataset.say!==undefined){speak(b.dataset.say,!!b.dataset.slow);return}if(b.dataset.answer!==undefined){submitAnswer(b.dataset.answer);return}if(b.dataset.word!==undefined){let i=Number(b.dataset.word);if(!state.answered&&state.order[state.idx]?.type==='order'&&!state.chosenTokens.includes(i)){state.chosenTokens.push(i);render()}return}if(b.dataset.unword!==undefined){let i=Number(b.dataset.unword);if(!state.answered&&state.order[state.idx]?.type==='order'){state.chosenTokens=state.chosenTokens.filter(x=>x!==i);render()}return}
switch(b.dataset.action){case'languages':languageDialog();break;case'menu':go('menu');break;case'nextpage':stop();state.page++;render();break;case'prev':stop();state.page--;render();break;case'practice':startTab('practice');break;case'explain':startTab('explain');break;case'test':startTab('test');break;case'checkorder':{const q=state.order[state.idx];if(!state.answered&&q?.type==='order'&&state.chosenTokens.length===q.tokens.length)submitAnswer(state.chosenTokens.map(i=>q.tokens[i]).join(' '));break;}case'nextquestion':nextQuestion();break;case'nextlesson':beginLesson(Math.min(activeLessons().length-1,state.lesson+1));break;case'reset':if(confirm(U('confirm'))){saved.best={};save();document.querySelector('#dialog').close();go('menu')}break}}
);
document.addEventListener('submit',e=>{if(e.target.matches('.inputanswer')){e.preventDefault();submitAnswer(e.target.querySelector('input').value)}});
langSelect.addEventListener('change',()=>setLang(langSelect.value));document.querySelector('#home').addEventListener('click',()=>go('welcome'));document.querySelector('#help').addEventListener('click',()=>showDialog(U('help'),U('helpDesc').split(' · ')[0]+'\n\n🔇 '+recordingErrors[saved.lang],true));document.querySelector('#closeDialog').addEventListener('click',()=>document.querySelector('#dialog').close());render();

if(speechEngine&&typeof speechEngine.addEventListener==='function')speechEngine.addEventListener('voiceschanged',()=>{if(state.view==='lesson'&&state.tab==='explain')render();else updateVoiceStatus()});
