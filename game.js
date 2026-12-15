const $ = (id) => document.getElementById(id);

const statsMeta = [
  { key: "career", label: "事業・成就", icon: "↗" },
  { key: "relationship", label: "人際・關係", icon: "♡" },
  { key: "wealth", label: "財務・資源", icon: "＄" },
  { key: "happiness", label: "內心・幸福", icon: "✧" }
];

const chapters = [
  {
    age: 18, title: "十八歲・新的起點", subtitle: "人生的第一個岔路口，正等著你。",
    kicker: "THE BEGINNING", storyTitle: "你想成為什麼樣的大人？",
    story: "高中生活即將結束，你站在人生第一個重要的十字路口。身邊的人都在談論升學、未來與理想。有人早已決定方向，有人還在摸索，而你也開始思考：究竟要走一條安穩的路，還是勇敢追逐心裡的可能？",
    quote: "未來不是被預測出來的，而是被選擇出來的。",
    choices: [
      { label: "選擇自己真正有興趣的科系", effect: { career: 9, happiness: 8 }, result: "你決定把興趣放在第一位。這條路或許不一定最容易，但你開始期待每一堂課，也逐漸找到自己的方向。" },
      { label: "選擇就業前景較好的科系", effect: { career: 12, wealth: 5, happiness: -2 }, result: "你把未來的穩定納入考量。雖然偶爾會懷疑自己，但你相信，能力與選擇權會在努力中慢慢累積。" },
      { label: "先休息一年，探索真正想要的生活", effect: { happiness: 12, relationship: 3, career: -3 }, result: "你給自己一段喘息的時間。旅行、閱讀、嘗試新事物，讓你更認識自己，也更明白想去的地方。" },
      { label: "聽從家人的期待，選擇他們認為好的路", effect: { relationship: 8, wealth: 3, happiness: -5 }, result: "你暫時沿著家人期待的方向前進。這份選擇帶來支持，也提醒你未來要學會分辨自己的聲音。" }
    ]
  },
  {
    age: 20, title: "二十歲・離開熟悉的圈子", subtitle: "新的環境，讓你重新認識自己。",
    kicker: "NEW CONNECTIONS", storyTitle: "大學生活，開始有了自己的模樣。",
    story: "課業、社團、打工與朋友，生活忽然變得很滿。你遇見不同背景的人，也第一次真正感受到：每個人都有自己的步調。最近，一個機會出現在眼前——它可能改變你的生活，也可能讓你必須重新安排時間。",
    quote: "成長有時不是變得更厲害，而是更知道自己要什麼。",
    choices: [
      { label: "加入社團，拓展人際與視野", effect: { relationship: 12, happiness: 5 }, result: "你認識了一群志同道合的人。忙碌的日子裡，多了分享與陪伴，也讓你學會與不同的人合作。" },
      { label: "專注課業，爭取獎學金與好成績", effect: { career: 12, wealth: 4, happiness: -3 }, result: "你把時間投入學習，成績逐漸亮眼。你知道這段努力不一定立刻有回報，但它正在替未來鋪路。" },
      { label: "開始打工，累積社會經驗", effect: { wealth: 9, career: 7, relationship: 3 }, result: "你第一次靠自己的時間換取收入，也學會面對客人、同事與責任。課本以外的世界，讓你成長不少。" },
      { label: "安排一趟獨旅，認識更大的世界", effect: { happiness: 12, career: 2, relationship: 2 }, result: "你帶著一點不安出發，卻帶著更多勇氣回來。原來離開熟悉的地方，也能更靠近真正的自己。" }
    ]
  },
  {
    age: 22, title: "二十二歲・走進社會", subtitle: "第一次為自己的選擇負責。",
    kicker: "FIRST STEP", storyTitle: "畢業之後，你想先做什麼？",
    story: "畢業季到了。履歷寄出、面試邀約、同學各自奔向不同城市。有人準備考研究所，有人已經找到工作。你也收到一個邀請：它不完美，卻可能是踏入社會的第一步。",
    quote: "不用一次就走到終點，願意踏出第一步就很好。",
    choices: [
      { label: "進入企業，從基層累積經驗", effect: { career: 14, wealth: 7 }, result: "你接受了工作。起初有些手忙腳亂，但一次次解決問題後，你開始建立專業，也逐漸找到自己的價值。" },
      { label: "繼續升學，投資自己的專業", effect: { career: 12, wealth: -4, happiness: 3 }, result: "你選擇再給自己一段學習時間。研究與訓練讓你更有底氣，也讓你看見更長遠的可能。" },
      { label: "嘗試自由接案或創業", effect: { career: 10, wealth: 2, happiness: 8 }, result: "你走上一條不太穩定的路。自由伴隨著壓力，但每一次成功接案，都讓你更相信自己的能力。" },
      { label: "先到不同地方工作與旅行", effect: { happiness: 12, relationship: 5, career: 1 }, result: "你沒有急著定下來，而是讓自己多看、多聽、多體驗。這些經歷，成為你往後做決定的重要養分。" }
    ]
  },
  {
    age: 25, title: "二十五歲・生活的重量", subtitle: "你開始明白，理想需要現實支撐。",
    kicker: "REALITY & DREAMS", storyTitle: "當工作與生活開始拉扯，你會怎麼選？",
    story: "幾年過去，你已經不再是剛出社會的新人。工作開始有了責任，生活也有了固定節奏。某天，你發現自己累了：升遷機會、薪水、生活品質似乎不能同時擁有。你需要重新決定，什麼才是現在最重要的事。",
    quote: "努力生活，不代表必須把自己耗盡。",
    choices: [
      { label: "接受升遷，挑戰更高的職位", effect: { career: 14, wealth: 9, happiness: -5 }, result: "你接下新的責任，工作時間變長，壓力也增加。但你學會帶領團隊，並在挑戰中看見自己的成長。" },
      { label: "轉職，尋找更適合自己的環境", effect: { career: 8, happiness: 10, wealth: -2 }, result: "你鼓起勇氣離開熟悉的地方。轉換並不容易，但新的環境讓你重新找回工作的熱情。" },
      { label: "維持現狀，把生活品質放在前面", effect: { happiness: 12, relationship: 5 }, result: "你沒有追逐每一個升遷機會，而是把時間留給自己。生活變得更平衡，也更有餘裕照顧重要的人。" },
      { label: "開始經營副業，替未來增加可能", effect: { career: 7, wealth: 8, happiness: 2 }, result: "你利用下班時間經營自己的小計畫。雖然辛苦，卻讓你多了一份掌握未來的踏實感。" }
    ]
  },
  {
    age: 28, title: "二十八歲・關係與承諾", subtitle: "人生不只關於成就，也關於陪伴。",
    kicker: "PEOPLE & PROMISES", storyTitle: "面對重要的關係，你會如何選擇？",
    story: "朋友開始結婚、有人搬到遠方，也有人漸漸失去聯絡。你身邊有一個重要的人，最近你們談起未來：住在哪裡、要不要一起生活、如何分配彼此的時間。你知道，關係需要的不只是喜歡，還有理解與承諾。",
    quote: "好的關係，不是誰為誰放棄人生，而是一起找到方向。",
    choices: [
      { label: "與伴侶一起規劃長遠未來", effect: { relationship: 15, happiness: 8, wealth: -2 }, result: "你們開始認真討論未來。過程中有磨合，但也因為願意溝通，讓彼此的關係更穩定。" },
      { label: "暫時把重心放在自己身上", effect: { career: 6, happiness: 7, relationship: -2 }, result: "你誠實說出自己的想法，選擇先照顧好自己。真正適合的關係，不必靠勉強來維持。" },
      { label: "花更多時間陪伴家人與朋友", effect: { relationship: 14, happiness: 7 }, result: "你重新安排生活，把時間留給重要的人。那些平凡的聚餐與問候，成為你最珍惜的日常。" },
      { label: "勇敢結束不適合的關係", effect: { relationship: -3, happiness: 10, career: 2 }, result: "離開並不輕鬆，但你終於不再委屈自己。你開始相信，放下有時也是一種照顧。" }
    ]
  },
  {
    age: 32, title: "三十二歲・重新定義成功", subtitle: "你想用什麼標準，衡量自己的人生？",
    kicker: "REDEFINE SUCCESS", storyTitle: "如果不再和別人比較，你會怎麼生活？",
    story: "你已經走過不少路，也曾經羨慕別人的成就。某次聚會後，你突然發現，大家看似相似的人生，其實都有不同的難題。你開始思考：如果不再用薪水、職稱或外界眼光衡量自己，成功會是什麼模樣？",
    quote: "人生不是一場排名，而是一段屬於自己的旅程。",
    choices: [
      { label: "追求專業巔峰，成為領域中的專家", effect: { career: 15, wealth: 6, happiness: 1 }, result: "你持續深耕專業，逐漸成為別人信任的對象。你不再只為了被肯定，而是享受把事情做好的過程。" },
      { label: "建立穩定的財務與生活基礎", effect: { wealth: 15, happiness: 5 }, result: "你開始有計畫地儲蓄與理財，生活更有安全感。你明白，財務穩定帶來的不是炫耀，而是選擇的自由。" },
      { label: "投入喜歡的事，讓生活更有熱情", effect: { happiness: 15, career: 3, wealth: -2 }, result: "你重新拾起曾經喜歡的事。生活不一定更輕鬆，但每天醒來時，你更期待接下來的日子。" },
      { label: "把時間留給家人、朋友與自己", effect: { relationship: 13, happiness: 10 }, result: "你不再把所有時間交給工作。那些一起吃飯、散步與聊天的片刻，慢慢成為人生最重要的收藏。" }
    ]
  },
  {
    age: 38, title: "三十八歲・生活的答案", subtitle: "你已經走過一段路，也更懂得取捨。",
    kicker: "THE LIFE YOU BUILD", storyTitle: "當生活逐漸穩定，你想留下什麼？",
    story: "你回頭看，十八歲時那些令人焦慮的問題，現在有些已經有了答案，有些仍然沒有。生活中有責任、有牽掛，也有一些還沒完成的夢想。你有機會做一件真正想做的事，但它需要你重新分配時間與資源。",
    quote: "不必活成誰期待的樣子，能對自己的生活感到踏實就好。",
    choices: [
      { label: "帶領團隊，創造更大的影響力", effect: { career: 12, relationship: 5, wealth: 5 }, result: "你開始把經驗傳承給別人。看著團隊成長，你發現成就不只是自己走得多遠，也包括帶著多少人一起前進。" },
      { label: "安排長假，完成擱置已久的夢想", effect: { happiness: 15, wealth: -5, relationship: 3 }, result: "你終於替夢想留出空間。這段時間讓你重新充電，也提醒自己，生活不該只有待辦清單。" },
      { label: "投入公益或社會參與", effect: { relationship: 10, happiness: 12, career: 2 }, result: "你把能力用在更大的地方。看見自己的行動帶來改變，你感受到一種不同於職場成就的滿足。" },
      { label: "維持平凡而安穩的日常", effect: { happiness: 10, wealth: 6, relationship: 6 }, result: "你選擇珍惜眼前。規律的生活、健康的身體與重要的人都在身邊，原來平凡本身就很珍貴。" }
    ]
  },
  {
    age: 45, title: "四十五歲・回望與前行", subtitle: "走到這裡，你會如何形容自己的人生？",
    kicker: "A LIFE, YOURS", storyTitle: "如果能對十八歲的自己說一句話……",
    story: "時間走得比想像中快。你經歷過選擇、失去、相遇與重新開始，也慢慢明白人生從來不是一路順遂。現在的你，擁有一段獨一無二的故事。最後，你想用什麼心情，迎接下一個階段？",
    quote: "人生沒有完美劇本，但你始終有權利寫下下一頁。",
    choices: [
      { label: "我為自己的努力感到驕傲", effect: { career: 5, happiness: 10 }, result: "你沒有忘記那些辛苦的日子，也不再只盯著未完成的目標。你願意肯定一路走來的自己。" },
      { label: "我最珍惜的是一路陪伴我的人", effect: { relationship: 12, happiness: 8 }, result: "你想起那些陪你走過高低起伏的人。比起得到多少，你更感謝生命裡曾經真心相待的每一份情誼。" },
      { label: "我還有夢想，想繼續勇敢嘗試", effect: { career: 5, happiness: 12 }, result: "你沒有把年齡當成限制。只要心裡還有想去的地方，就永遠有重新出發的理由。" },
      { label: "我接受不完美，也感謝現在的生活", effect: { happiness: 15, relationship: 5 }, result: "你終於不再苛求每件事都要有完美答案。你接受走過的彎路，也願意溫柔地看待自己。" }
    ]
  }
];

let state = null;
let currentChapter = 0;
let selectedChoice = false;
let soundEnabled = false;
let audioContext = null;

function freshState() {
  return { career: 30, relationship: 30, wealth: 30, happiness: 30, history: [], age: 18 };
}
function clamp(value) { return Math.max(0, Math.min(100, value)); }
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function playTone(frequency = 520) {
  if (!soundEnabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.connect(gain); gain.connect(audioContext.destination);
    oscillator.frequency.value = frequency; oscillator.type = "sine";
    gain.gain.setValueAtTime(.045, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + .16);
    oscillator.start(); oscillator.stop(audioContext.currentTime + .17);
  } catch (_) {}
}
function renderStats() {
  $("statList").innerHTML = statsMeta.map(stat => `
    <div class="stat-item">
      <div class="stat-top"><span>${stat.icon}　${stat.label}</span><strong>${state[stat.key]}</strong></div>
      <div class="stat-track"><div class="stat-fill" style="width:${state[stat.key]}%"></div></div>
    </div>`).join("");
}
function renderLog() {
  $("logCount").textContent = state.history.length;
  $("lifeLog").innerHTML = state.history.length
    ? state.history.map(item => `<li><strong>${item.age} 歲</strong>・${item.choice}</li>`).join("")
    : '<li class="empty-log">你的故事即將開始。</li>';
}
function renderChapter() {
  const chapter = chapters[currentChapter];
  selectedChoice = false;
  $("chapterTitle").textContent = chapter.title;
  $("chapterSubtitle").textContent = chapter.subtitle;
  $("ageNumber").textContent = chapter.age;
  $("profileAge").textContent = `${chapter.age} 歲 · 探索中`;
  $("progressText").textContent = `人生旅程 ${String(currentChapter + 1).padStart(2, "0")} / 08`;
  $("progressPercent").textContent = `${Math.round((currentChapter + 1) / chapters.length * 100)}%`;
  $("progressFill").style.width = `${(currentChapter + 1) / chapters.length * 100}%`;
  $("storyKicker").textContent = chapter.kicker;
  $("storyTitle").textContent = chapter.storyTitle;
  $("storyText").textContent = chapter.story;
  $("storyQuote").textContent = chapter.quote;
  $("feedback").classList.add("hidden");
  $("choices").classList.remove("hidden");
  $("choices").innerHTML = chapter.choices.map((choice, index) => `
    <button class="choice-button" data-choice="${index}">
      <span>${choice.label}</span><span class="choice-arrow">↗</span>
    </button>`).join("");
  $("choices").querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => chooseOption(Number(button.dataset.choice)));
  });
  renderStats(); renderLog();
}
function chooseOption(index) {
  if (selectedChoice) return;
  selectedChoice = true;
  const chapter = chapters[currentChapter];
  const choice = chapter.choices[index];
  Object.entries(choice.effect).forEach(([key, value]) => { state[key] = clamp(state[key] + value); });
  state.age = chapter.age;
  state.history.push({ age: chapter.age, choice: choice.label });
  $("choices").classList.add("hidden");
  $("feedbackText").textContent = choice.result;
  $("feedback").classList.remove("hidden");
  $("continueButton").innerHTML = currentChapter === chapters.length - 1 ? "看看我的人生結局 <span>→</span>" : "繼續前進 <span>→</span>";
  renderStats(); renderLog(); playTone(620);
}
function makeEnding() {
  const average = Math.round(statsMeta.reduce((sum, stat) => sum + state[stat.key], 0) / 4);
  const maxStat = statsMeta.reduce((best, item) => state[item.key] > state[best.key] ? item : best, statsMeta[0]);
  let title, copy, quote;
  if (state.happiness >= 65 && state.relationship >= 55) {
    title = "溫柔而豐盛的人生";
    copy = "你的人生或許沒有每一步都走在最快的道路上，但你始終記得生活的溫度。你珍惜關係，也願意照顧自己的內心。回頭看，那些平凡的相聚與真誠的選擇，已經拼成很珍貴的風景。";
    quote = "「幸福不是抵達某個地方，而是走在路上時，知道自己為何而走。」";
  } else if (state.career >= 65) {
    title = "持續前行的實踐者";
    copy = "你是一個願意為目標付出的人。一次次挑戰讓你累積能力，也讓你在自己的領域留下足跡。你或許曾經疲憊，但你沒有停止探索更好的可能。接下來，別忘了也把時間留給自己。";
    quote = "「你走過的每一步，都讓今天的你更有力量。」";
  } else if (state.wealth >= 65) {
    title = "掌握選擇權的生活家";
    copy = "你重視穩定，也懂得替未來預留空間。你逐漸建立自己的安全感，讓人生不必總是被現實推著走。真正的富足不只是數字，而是你有能力選擇想過的生活。";
    quote = "「真正的自由，是有能力選擇自己想要的日子。」";
  } else if (state.happiness >= 60) {
    title = "忠於內心的探索者";
    copy = "你沒有把人生過成一張只有成績的表格。你願意嘗試、停下、重新開始，也願意為喜歡的事留出空間。你的故事提醒著自己：人生不只要有所成就，也要有感受生活的能力。";
    quote = "「願你一直保有喜歡世界、也喜歡自己的能力。」";
  } else if (state.relationship >= 60) {
    title = "珍惜連結的同行者";
    copy = "你知道人生的重量，有時來自肩上的責任，有時來自身邊的人。你願意傾聽、陪伴，也懂得在關係裡學習。那些彼此支持的時刻，讓你的生命有了深刻而柔軟的意義。";
    quote = "「人生最好的風景，有時是身旁一起走路的人。」";
  } else {
    title = "仍在書寫的自由靈魂";
    copy = "你的人生沒有被單一標籤定義。你可能走過彎路，也有尚未完成的願望，但這些都不代表失敗。你仍然可以改變方向、重新選擇，讓下一段故事有新的可能。";
    quote = "「故事還沒有結束，你永遠可以重新寫下下一頁。」";
  }
  $("endingTitle").textContent = title;
  $("endingText").textContent = copy;
  $("endingQuote").textContent = quote;
  $("endingStats").innerHTML = statsMeta.map(stat => `<div class="ending-stat"><span>${stat.label}</span><strong>${state[stat.key]}</strong></div>`).join("");
  $("introScreen").classList.add("hidden");
  $("gameScreen").classList.add("hidden");
  $("endingScreen").classList.remove("hidden");
  $("profileName").textContent = "未命名的人生";
  $("avatar").textContent = "你";
  state.ending = { title, average, maxStat: maxStat.label };
  try { localStorage.setItem("lifeUndefinedLastGame", JSON.stringify(state)); } catch (_) {}
  playTone(740);
}
function startGame() {
  state = freshState(); currentChapter = 0;
  $("introScreen").classList.add("hidden");
  $("endingScreen").classList.add("hidden");
  $("gameScreen").classList.remove("hidden");
  renderChapter();
}
$("startButton").addEventListener("click", () => { startGame(); playTone(520); });
$("continueButton").addEventListener("click", () => {
  if (currentChapter < chapters.length - 1) { currentChapter++; renderChapter(); playTone(560); }
  else makeEnding();
});
$("restartTop").addEventListener("click", () => {
  if (state && state.history.length && !confirm("確定要重新開始嗎？目前的人生進度將會重設。")) return;
  startGame();
});
$("playAgain").addEventListener("click", startGame);
$("soundToggle").addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  $("soundLabel").textContent = soundEnabled ? "音效開啟" : "音效關閉";
  if (soundEnabled) playTone(520);
});
$("shareResult").addEventListener("click", async () => {
  const summary = `我的人生結局：${state.ending.title}\n事業成就：${state.career}\n人際關係：${state.relationship}\n財務資源：${state.wealth}\n內心幸福：${state.happiness}\n每一個選擇，都寫成了現在的我。`;
  try {
    await navigator.clipboard.writeText(summary);
    showToast("人生結局已複製，可以分享給朋友了。");
  } catch (_) {
    const area = document.createElement("textarea"); area.value = summary; document.body.appendChild(area); area.select(); document.execCommand("copy"); area.remove();
    showToast("人生結局已複製。");
  }
});
