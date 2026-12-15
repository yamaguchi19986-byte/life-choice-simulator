const $=id=>document.getElementById(id), KEY='lifeUndefinedV3Save';
const stats=[['career','事業成就'],['relationship','人際關係'],['wealth','財務資源'],['happiness','內心幸福']];
const chapters=[
[18,'十八歲・新的起點','人生的第一個岔路口，正等著你。','你即將離開熟悉的校園。有人已經決定方向，有人仍在摸索。你開始思考，未來想成為什麼樣的大人？','未來不是被預測出來的，而是被選擇出來的。',[
['選擇真正有興趣的科系',{career:8,happiness:8},'你把興趣放在第一位，開始期待每一次學習。'],
['選擇就業前景好的科系',{career:12,wealth:4},'你重視未來的穩定，決定先累積能力與選擇權。'],
['先探索世界，暫時不急著決定',{happiness:12,relationship:3},'你給自己時間旅行、閱讀與體驗，慢慢認識自己。'],
['聽從家人的期待',{relationship:8,wealth:3,happiness:-4},'家人的支持讓你安心，也提醒你別忘了自己的聲音。']]],
[20,'二十歲・青春與選擇','你開始建立自己的生活圈。','大學生活變得忙碌。社團、課業、打工與朋友，讓你看見不同的人生可能。你想把時間放在哪裡？','每個人的步調不同，不必急著和誰比較。',[
['加入社團，拓展人際',{relationship:12,happiness:5},'你認識了志同道合的朋友，生活多了分享與陪伴。'],
['專注課業，爭取好成績',{career:12,wealth:3,happiness:-2},'你把時間投入學習，替未來累積更多籌碼。'],
['開始打工，累積經驗',{wealth:8,career:7},'你學會獨立，也更理解金錢與責任的重量。'],
['安排一趟獨旅',{happiness:12,relationship:2},'你帶著不安出發，卻帶著更多勇氣回來。']]],
[22,'二十二歲・走進社會','第一次為自己的選擇負責。','畢業季到了。有人考研究所，有人開始工作，也有人決定換一個城市生活。你收到幾個不同的機會。','願意踏出第一步，就已經很了不起。',[
['進入企業，從基層累積',{career:14,wealth:7},'你開始累積專業，逐漸找到自己在職場的位置。'],
['繼續升學，投資專業',{career:12,wealth:-4,happiness:2},'你選擇再學習一段時間，為未來打好基礎。'],
['嘗試創業或自由接案',{career:10,happiness:8,wealth:2},'你走上不確定的路，但也更能掌握自己的方向。'],
['先工作旅行、探索生活',{happiness:12,relationship:4},'你讓自己多看多聽，這些經歷成為往後的養分。']]],
[25,'二十五歲・生活的重量','理想開始遇上現實。','工作逐漸穩定，責任也越來越多。升遷、轉職、副業與生活品質，你需要做出取捨。','努力生活，不代表必須把自己耗盡。',[
['接受升遷，挑戰管理職',{career:14,wealth:8,happiness:-4},'你接下新的責任，學會帶領團隊，也承受更多壓力。'],
['轉職，尋找適合的環境',{career:7,happiness:10,wealth:-2},'你鼓起勇氣改變，重新找回工作的熱情。'],
['維持現狀，重視生活品質',{happiness:12,relationship:4},'你替自己留下時間，生活逐漸平衡。'],
['經營副業，增加收入來源',{career:7,wealth:9},'你利用下班時間打造另一種可能。']]],
[30,'三十歲・愛與承諾','你開始思考想和誰一起走下去。','一段關係逐漸變得重要。你們談起未來、生活習慣、金錢觀與家庭期待。你會如何面對感情？','好的關係，是一起找到方向，而不是誰放棄自己。',[
['認真經營一段感情',{relationship:14,happiness:8},'你願意溝通與理解，關係慢慢穩定。', {partner:true}],
['接受朋友介紹，認識新對象',{relationship:8,happiness:4},'你打開心房，讓新的緣分有機會發生。', {crush:true}],
['暫時專注自己與工作',{career:8,happiness:5},'你先照顧自己的生活，也更清楚想要什麼。'],
['結束不適合的關係',{happiness:9,relationship:-3},'你選擇誠實面對，不再勉強自己。']]],
[35,'三十五歲・家庭與責任','生活開始有了新的重心。','你可能正在建立家庭，也可能享受自己的生活。房子、孩子、工作與長輩，都讓你重新安排時間。','長大不是把所有事扛起來，而是學會分配愛與責任。',[
['結婚，建立共同生活',{relationship:14,wealth:-5,happiness:7},{partner:true,married:true}],
['迎接孩子，成為父母',{relationship:15,happiness:8,wealth:-8},{child:true,partner:true,married:true}],
['把重心放在事業與自我實現',{career:12,wealth:6},{}],
['維持自在的生活方式',{happiness:12,wealth:3},{ }]]],
[45,'四十五歲・重新定義成功','你開始用自己的標準衡量人生。','走過一些高低起伏，你更知道什麼值得珍惜。你有機會做出新的改變。','人生不是排名，而是一段屬於自己的旅程。',[
['成為領域中的專家',{career:15,wealth:5},'你持續深耕，成為值得信任的專業人士。'],
['建立穩定財務與資產',{wealth:15,happiness:4},'你有計畫地安排財務，逐漸取得生活的選擇權。'],
['投入喜歡的事與興趣',{happiness:15,career:2},'你重新拾起熱愛，生活變得更有溫度。'],
['花時間陪伴重要的人',{relationship:14,happiness:9},'你把時間留給家人朋友，珍惜平凡日常。']]],
[55,'五十五歲・人生下半場','你開始思考下一個十年的樣子。','工作可能進入成熟期，孩子逐漸長大，父母也需要更多照顧。你想怎麼安排接下來的日子？','人生每個階段，都可以重新選擇。',[
['持續工作，傳承經驗',{career:10,wealth:7},'你把經驗分享給年輕一代，找到新的成就感。'],
['規劃退休與財務',{wealth:13,happiness:5},'你開始安排退休生活，讓未來更安心。'],
['多旅行，完成夢想清單',{happiness:14,wealth:-4},'你把時間留給想去的地方，收藏新的回憶。'],
['照顧家庭與親友',{relationship:13,happiness:7},'你更珍惜相聚時光，也成為家人的依靠。']]],
[65,'六十五歲・慢下來的生活','退休不代表人生停止。','你有更多時間安排自己的日常。可能旅行、學習、陪伴孫輩，也可能開始一個全新的興趣。','生活的豐富，不只由工作定義。',[
['開始長期旅行',{happiness:14,wealth:-5},'你用不同的風景豐富生活，心境也更加開闊。'],
['學習新技能與興趣',{happiness:11,career:2},'你發現學習沒有年齡限制，每天都有新鮮事。'],
['陪伴家人與孫輩',{relationship:14,happiness:8},'平凡的相處成為你最珍貴的禮物。'],
['參與社區與志工活動',{relationship:10,happiness:12},'你將經驗與時間分享出去，感受到被需要的價值。']]],
[80,'八十歲・回望一生','你走過了漫長而獨特的旅程。','八十歲的你，坐在熟悉的窗邊，回想這一生。曾經的選擇、遇見的人、走過的路，都成為了生命的一部分。最後，你想用什麼心情看待自己？','沒有完美的人生，只有真實走過的人生。',[
['我為努力過的自己感到驕傲',{career:5,happiness:10},'你肯定一路走來的自己，也感謝曾經沒有放棄。'],
['我最珍惜的是身邊的人',{relationship:12,happiness:8},'你想起陪伴過彼此的人，心裡充滿感謝。'],
['我很慶幸自己勇敢追夢',{happiness:12,career:4},'你沒有把人生留給遺憾，仍然為夢想踏出過每一步。'],
['我接受不完美，也感謝一切',{happiness:15,relationship:5},'你溫柔地接納自己，明白這一生已經有它獨特的價值。']]]
];
const events=[
['意外的升遷機會','主管肯定你長期的努力，提出新的職務邀請。你願意接受挑戰。',{career:5,wealth:3}],
['久違的老朋友','一位多年沒見的朋友突然聯絡你，聊起過去，也約定下次見面。',{relationship:5,happiness:2}],
['計畫外的支出','家中設備突然需要維修，你得重新安排這個月的預算。',{wealth:-5}],
['一個人的小旅行','你臨時安排了短途旅行，放慢步調後，心情變得輕盈。',{happiness:5}],
['被看見的努力','你長期投入的事情終於得到肯定，這份回饋讓你更有信心。',{career:4,happiness:3}],
['家人的需要','家人最近需要你的陪伴。你調整行程，留出時間一起吃頓飯。',{relationship:5,happiness:2}],
['新的投資機會','朋友分享一個投資機會，你謹慎研究後決定小額嘗試。',{wealth:4,happiness:1}]
];
let S=null,stage=0,chosen=false,sound=false,ctx=null;
const clamp=n=>Math.max(0,Math.min(100,n));
function fresh(name,gender,origin){let base={career:30,relationship:30,wealth:30,happiness:30};if(origin==='富裕家庭')base.wealth+=15;if(origin==='需要早點獨立'){base.wealth-=8;base.career+=4;}return{name,gender,origin,...base,age:18,history:[],flags:{partner:false,married:false,child:false},usedEvents:[],lastResult:''};}
function toast(t){let x=$('toast');x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),2200);}
function beep(){if(!sound)return;try{ctx||=new(window.AudioContext||window.webkitAudioContext)();let o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(ctx.destination);o.frequency.value=560;g.gain.value=.035;o.start();o.stop(ctx.currentTime+.13);}catch(e){}}
function render(){let c=chapters[stage];chosen=false;S.age=c[0];$('chapterTitle').textContent=c[1];$('subtitle').textContent=c[2];$('age').textContent=c[0];$('playerAge').textContent=c[0]+' 歲 · 人生旅程中';$('stage').textContent=`人生旅程 ${String(stage+1).padStart(2,'0')} / 10`;$('percent').textContent=Math.round((stage+1)/10*100)+'%';$('bar').style.width=(stage+1)*10+'%';$('kicker').textContent='LIFE STAGE '+String(stage+1).padStart(2,'0');$('storyTitle').textContent=c[1];$('storyText').textContent=c[3];$('quote').textContent=c[4];$('feedback').classList.add('hidden');$('choices').classList.remove('hidden');$('choices').innerHTML=c[5].map((x,i)=>`<button class="choice" data-i="${i}"><span>${x[0]}</span><span>↗</span></button>`).join('');document.querySelectorAll('.choice').forEach(b=>b.onclick=()=>pick(+b.dataset.i));renderSide();}
function tags(){let a=[];if(S.flags.partner)a.push('穩定交往');if(S.flags.married)a.push('已婚');if(S.flags.child)a.push('育有孩子');return a.length?a:['人生探索中'];}
function renderSide(){$('playerLabel').textContent=S.name;$('avatar').textContent=S.name.slice(0,1);$('lifeTags').innerHTML=tags().map(t=>`<span>${t}</span>`).join('');$('stats').innerHTML=stats.map(([k,l])=>`<div class="stat"><div class="statline"><span>${l}</span><b>${S[k]}</b></div><div class="track"><div class="fill" style="width:${S[k]}%"></div></div></div>`).join('');$('logCount').textContent=S.history.length;$('log').innerHTML=S.history.length?S.history.map(h=>`<li><b>${h.age}歲</b>・${h.title}</li>`).join(''):'<li>你的故事即將開始。</li>';}
function pick(i){if(chosen)return;chosen=true;let c=chapters[stage],o=c[5][i];Object.entries(o[1]).forEach(([k,v])=>S[k]=clamp(S[k]+v));if(o[3])Object.assign(S.flags,o[3]);S.history.push({age:c[0],title:o[0]});S.lastResult=typeof o[2]==='string'?o[2]:'你的選擇為人生帶來了新的變化。';$('choices').classList.add('hidden');$('result').textContent=S.lastResult;$('feedback').classList.remove('hidden');$('next').textContent=stage===9?'回顧我的一生 →':'繼續人生 →';renderSide();save(true);beep();}
function randomEvent(){let pool=events.map((e,i)=>({...e,i})).filter(e=>!S.usedEvents.includes(e.i));if(!pool.length)return false;let e=pool[Math.floor(Math.random()*pool.length)];S.usedEvents.push(e.i);Object.entries(e[2]).forEach(([k,v])=>S[k]=clamp(S[k]+v));S.history.push({age:S.age,title:'突發事件：'+e[0]});$('kicker').textContent='AN UNEXPECTED MOMENT';$('storyTitle').textContent=e[0];$('storyText').textContent=e[1];$('quote').textContent='有些改變不在計畫裡，卻也成為人生的一部分。';$('choices').innerHTML='<button class="choice" id="eventDone"><span>接受這段意外，繼續前進</span><span>↗</span></button>';$('eventDone').onclick=()=>{advance();};$('feedback').classList.add('hidden');renderSide();return true;}
function advance(){if(stage===9){finish();return;}stage++;if(Math.random()<.58&&S.usedEvents.length<events.length&&randomEvent()){save(true);return;}render();save(true);}
function finish(){let title,text,quote;if(S.flags.child&&S.flags.married&&S.relationship>=55){title='有愛相伴的豐盛人生';text='你在一路前行的同時，也為愛與家庭留下了位置。生活有責任、有忙碌，也有許多值得珍藏的日常。';quote='「幸福不是永遠沒有風雨，而是有人願意與你一起面對。」';}else if(S.career>=65&&S.wealth>=55){title='獨當一面的成就人生';text='你憑著持續累積的能力與判斷，逐漸建立自己的專業與生活基礎。你擁有更多選擇權，能決定下一段路要往哪裡走。';quote='「努力的意義，是讓未來的自己擁有更多選擇。」';}else if(S.happiness>=65){title='忠於自己的自在人生';text='你願意停下、嘗試、重新開始，也願意為喜歡的事留出空間。你找到適合自己的步調，懂得生活本身就值得好好感受。';quote='「願你一直保有喜歡世界、也喜歡自己的能力。」';}else if(S.relationship>=65){title='珍惜連結的同行人生';text='你願意傾聽、陪伴，也懂得在關係裡學習。那些彼此支持的時刻，讓生命有了柔軟而深刻的意義。';quote='「人生最好的風景，是身旁一起走路的人。」';}else if(S.wealth>=65){title='掌握選擇權的穩定人生';text='你重視穩定，也懂得替未來預留空間。真正的富足不只是數字，而是你有能力選擇想過的生活。';quote='「真正的自由，是有能力選擇自己想要的日子。」';}else{title='仍在書寫的自由靈魂';text='你的人生沒有被單一標籤定義。你可能走過彎路，也有尚未完成的願望，但你仍然可以重新選擇。';quote='「故事還沒有結束，你永遠可以重新寫下下一頁。」';}
$('game').classList.add('hidden');$('ending').classList.remove('hidden');$('endTitle').textContent=title;$('endText').textContent=text;$('endQuote').textContent=quote;$('endTags').innerHTML=tags().map(t=>`<span>${t}</span>`).join('');$('endStats').innerHTML=stats.map(([k,l])=>`<div class="endstat"><small>${l}</small><b>${S[k]}</b></div>`).join('');S.ending=title;save(true);}
function save(silent=false){if(!S){if(!silent)toast('目前沒有可儲存的進度');return;}localStorage.setItem(KEY,JSON.stringify({S,stage,chosen}));if(!silent)toast('進度已儲存在這台裝置');}
function load(){let raw=localStorage.getItem(KEY);if(!raw){toast('找不到存檔');return;}try{let d=JSON.parse(raw);S=d.S;stage=d.stage;chosen=d.chosen;$('intro').classList.add('hidden');$('ending').classList.add('hidden');$('game').classList.remove('hidden');render();if(chosen){$('choices').classList.add('hidden');$('result').textContent=S.lastResult||'你已經做出這個階段的選擇。';$('feedback').classList.remove('hidden');$('next').textContent=stage===9?'回顧我的一生 →':'繼續人生 →';}toast('讀取成功');}catch(e){toast('存檔讀取失敗');}}
$('begin').onclick=()=>$('modal').classList.remove('hidden');$('closeModal').onclick=()=>$('modal').classList.add('hidden');$('confirm').onclick=()=>{S=fresh($('name').value.trim()||'旅人',$('gender').value,$('origin').value);stage=0;chosen=false;$('modal').classList.add('hidden');$('intro').classList.add('hidden');$('ending').classList.add('hidden');$('game').classList.remove('hidden');render();save(true);};$('next').onclick=advance;$('saveBtn').onclick=()=>save();$('loadBtn').onclick=load;$('soundBtn').onclick=()=>{sound=!sound;$('soundBtn').textContent='音效：'+(sound?'開':'關');beep();};$('again').onclick=()=>{$('ending').classList.add('hidden');$('intro').classList.remove('hidden');};$('copy').onclick=async()=>{let t=`我的人生結局：${S.ending}\\n角色：${S.name}\\n${stats.map(([k,l])=>l+'：'+S[k]).join('\\n')}\\n${tags().join('、')}`;try{await navigator.clipboard.writeText(t);toast('結局已複製');}catch(e){toast('瀏覽器不允許複製，請手動記錄');}};
