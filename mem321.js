/* 321聖經講義 · 記在心裡（mem321.js，約書亞記）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["神要約書亞剛強壯膽，是因為耶和華會怎樣？",9,9], cloze: ["剛強壯膽","必與你同在"],
       keys: [["剛","神三次吩咐約書亞要剛強壯膽，因為地要藉他承受為業","1:1–6"],["書","律法書不可離開口，總要晝夜思想，道路就可以亨通","1:7–8"],["同","無論往哪裡去，耶和華你的神必與你同在","1:9–18"]],
       pic: "約旦河邊，一位新的領袖站在河岸，手裡捧著一卷打開的書，身後是整個營地；天空中有一隻手向他伸來，說：我與你同在。" },
  2: { ask: ["喇合怎樣承認耶和華是神？",11,11], cloze: ["耶和華","上天下地"],
       keys: [["探","約書亞暗暗打發兩個人窺探耶利哥，來到喇合的家","2:1–7"],["線","喇合要把朱紅線繩繫在窗戶上，她的家人就得保全","2:8–21"],["信","探子回報：耶和華果然將那全地交在我們手中","2:22–24"]],
       pic: "一座城牆邊上的小房子，窗戶垂下一條朱紅線繩；屋裡的女人望著遠方，眼睛裡有光。" },
  3: { ask: ["約櫃走在百姓前面，百姓和約櫃要相離多遠？",4,4], cloze: ["自潔","行奇事"],
       keys: [["櫃","約櫃走在百姓前頭，百姓跟著約櫃走","3:1–6"],["水","祭司腳一入水，從上往下流的水就停住","3:7–16"],["乾","祭司在河中的乾地上站定，以色列眾人都從乾地上過去","3:17"]],
       pic: "一條漲滿的大河，兩旁的水像牆一樣立起來；一群人抬著金色的櫃，穩穩地站在乾地中間，後面的人排成長長的隊伍走過。" },
  4: { ask: ["日後子孫問起這些石頭，要怎樣告訴他們？",7,7], cloze: ["大有能力","永遠敬畏"],
       keys: [["石","十二個人，每支派一人，取十二塊石頭","4:1–9"],["問","日後子孫問，要告訴他們神的作為","4:6–7, 21–24"],["畏","使地上萬民知道耶和華的手大有能力，也使人永遠敬畏","4:19–24"]],
       pic: "河中立著一堆石頭，岸上也有一堆；一位老人指著石頭，一個孩子仰著頭，睜大眼睛聽他講。" },
  5: { ask: ["耶和華軍隊的元帥吩咐約書亞怎樣做？",15,15], cloze: ["鞋脫下來","是聖的"],
       keys: [["割","第二次給以色列人行割禮，埃及的羞辱就滾去了","5:2–9"],["糧","吃那地的出產，嗎哪就止住了","5:10–12"],["鞋","耶和華軍隊的元帥出現，吩咐把腳上的鞋脫下來","5:13–15"]],
       pic: "一位戰士跪在地上，鞋子放在身邊；前面站著一位手持刀劍的元帥，腳下的地面發出柔和的光。" },
  6: { ask: ["聽見角聲，眾百姓要做甚麼，城牆就必塌陷？",5,5], cloze: ["耶利哥的王","交在你手中"],
       keys: [["繞","六日每日繞城一次，第七日繞城七次","6:1–15"],["呼","聽見角聲，眾百姓大聲呼喊，城牆就塌陷","6:16–21"],["救","喇合與她父家得救，住在以色列中","6:22–27"]],
       pic: "一座高牆的城，一群人安靜地繞行；第七天，角聲與呼喊一起升起，牆像沙一樣向下滑落。" },
  7: { ask: ["約書亞勸亞干要做甚麼？",19,19], cloze: ["將榮耀歸給","在他面前認罪"],
       keys: [["敗","以色列人在艾城人面前逃跑，眾民的心消化如水","7:1–9"],["罪","耶和華指出有當滅的物在以色列中間，要按支派一一近前來","7:10–18"],["認","亞干承認：我實在得罪了耶和華－以色列的神","7:19–26"]],
       pic: "一座被打敗的營地，一個人跪在地上撕裂衣服；帳棚底下的泥土裡露出一角發亮的東西，天上有一道光照在上面。" },
  8: { ask: ["約書亞宣讀摩西所吩咐的話，有沒有留下一句沒讀？",35,35], cloze: ["婦女、孩子","沒有一句不宣讀"],
       keys: [["艾","失敗以後，神再說：不要懼怕，我已把艾城交在你手裡","8:1–29"],["壇","在以巴路山上為耶和華築壇，奉獻燔祭和平安祭","8:30–31"],["讀","把律法抄寫在石頭上，祝福咒詛的話都宣讀了一遍","8:32–35"]],
       pic: "兩座山之間，一位領袖站在石頭前大聲宣讀，老人、婦女、孩子和外人都仰著臉認真聽；山上有一座用整塊石頭築成的壇，冒著輕煙。" },
  9: { ask: ["以色列人受了基遍人些食物，卻沒有做甚麼？",14,14], cloze: ["食物","求問耶和華"],
       keys: [["詭","基遍的居民設詭計，假充使者","9:1–13"],["誓","受了食物，沒有求問耶和華，就與他們立約起誓","9:14–21"],["僕","基遍人成為會眾劈柴挑水的人","9:22–27"]],
       pic: "一群風塵僕僕的人，身上穿著補丁的衣服，舉著長了霉的乾餅；對面的人只看見他們手上的東西，沒有抬頭看天。" },
  10: { ask: ["耶和華聽人的禱告，是因為耶和華怎樣？",14,14], cloze: ["聽人的禱告","為以色列爭戰"],
       keys: [["懼","耶路撒冷王聽見這些事就甚懼怕，聯合五王攻打基遍","10:1–5"],["日","約書亞禱告，日頭停在基遍，約有一日之久","10:6–15"],["爭","耶和華－以色列的神為以色列爭戰","10:42–43"]],
       pic: "一個人舉起手，向天空禱告；他身後的太陽停在天當中，天上有冰雹像石頭一樣落下來。" },
  11: { ask: ["約書亞對耶和華所吩咐摩西的，做到甚麼程度？",15,15], cloze: ["耶和華所吩咐","沒有一件懈怠"],
       keys: [["盟","北方諸王聯合，人數多如海邊的沙","11:1–5"],["行","約書亞照耶和華所吩咐的去行，沒有一件懈怠","11:6–15"],["平","奪了那全地，分給支派為業，國中太平","11:16–23"]],
       pic: "一片廣闊的原野，遠處是黑壓壓的軍隊；近處一位領袖手拿著一卷書，認真對照，一件一件打勾。" },
  12: { ask: ["這一章所列河西被擊殺的王，共計多少個？",24,24], cloze: ["得撒王","三十一個王"],
       keys: [["東","摩西在約旦河東擊殺希實本王西宏和巴珊王噩","12:1–6"],["西","約書亞在約旦河西擊殺諸王，將地分給各支派","12:7–8"],["王","一個一個列出被擊殺的王，共計三十一個","12:9–24"]],
       pic: "一幅長長的捲軸，上面一個一個寫著名字，旁邊有一位老人用手指一個一個數算；捲軸上方有一道光。" },
  13: { ask: ["摩西沒有把產業分給利未支派，因為耶和華是他們的甚麼？",33,33], cloze: ["是他們的產業","所應許"],
       keys: [["老","約書亞年紀老邁，耶和華對他說：還有許多未得之地","13:1–7"],["地","河東的地是摩西所分，以色列人沒有趕逐基述人、瑪迦人","13:8–13"],["業","利未支派的產業是耶和華自己，正如他所應許的","13:14–33"]],
       pic: "一位白髮的老人站在山頂，眺望遠方還沒有走過的地方；他手邊放著一卷分地的名單，旁邊的祭司手上捧著一支燃燒的火把。" },
  14: { ask: ["迦勒怎樣形容自己對耶和華的態度？",8,8], cloze: ["心消化","專心跟從"],
       keys: [["隨","迦勒專心跟從耶和華，摩西應許他腳所踏之地歸他","14:6–9"],["強","八十五歲的迦勒仍然強壯，力量如同四十歲","14:10–11"],["山","求你將耶和華應許我的這山地給我，約書亞就把希伯崙給他","14:12–15"]],
       pic: "一位八十五歲的老人，背著行囊，站在高山前仰頭望著；他的眼睛明亮，腳步穩健，身後是長長的來時路。" },
  15: { ask: ["押撒向她父親求甚麼？",19,19], cloze: ["賜福給我","水泉"],
       keys: [["界","猶大支派按著宗族拈鬮，得了四圍的交界","15:1–12"],["奪","迦勒得了希伯崙，俄陀聶奪取基列‧西弗","15:13–17"],["泉","押撒求水泉，她父親就把上泉下泉賜給她","15:18–19"]],
       pic: "乾旱的南地，一位女子騎在驢上向父親伸手；遠處的山坡，兩道清泉一高一低流下來。" },
  16: { ask: ["以法蓮人沒有趕出住在基色的哪一族人？",10,10], cloze: ["沒有趕出","做苦工的僕人"],
       keys: [["鬮","約瑟的子孫拈鬮所得之地","16:1–4"],["界","以法蓮支派按著宗族所得的地業","16:5–9"],["未","沒有趕出住基色的迦南人","16:10"]],
       pic: "一張攤開的地圖，邊界線畫得很整齊；角落裡有一小塊地，還有人影靜靜地留在那裡。" },
  17: { ask: ["約書亞對約瑟家說，山地雖是樹林，也可以怎樣？",18,18], cloze: ["山地也要歸你","你也可以砍伐"],
       keys: [["女","西羅非哈的女兒向約書亞求產業，約書亞照耶和華所吩咐的分給她們","17:3–6"],["嫌","約瑟子孫嫌山地窄小，說迦南人有鐵車","17:14–16"],["伐","約書亞說山地雖是樹林，你也可以砍伐","17:17–18"]],
       pic: "一片茂密的樹林，一把斧頭靠在樹旁；有人站在林子前，望著遠處的鐵車，卻舉起了手。" },
  18: { ask: ["約書亞對還沒有分到地業的人說，他們耽延不去，要到幾時？",3,3], cloze: ["耽延","要到幾時"],
       keys: [["耽","七個支派還沒有分到地業，約書亞說：你們耽延不去得，要到幾時呢","18:1–3"],["畫","每支派選三個人走遍那地，分做七分，寫在冊子上","18:4–9"],["鬮","約書亞在示羅耶和華面前為他們拈鬮分地","18:10–28"]],
       pic: "一群人在營地裡坐著不動；遠處一位領袖指著山，說出一句問話；有三個人背著行囊，拿著一卷空白的冊子站起來。" },
  19: { ask: ["以色列人分完地業以後，把地給誰為業？",49,49], cloze: ["分完了地業","嫩的兒子約書亞"],
       keys: [["鬮","西緬、西布倫、以薩迦、亞設、拿弗他利、但各支派按著宗族拈鬮","19:1–48"],["但","但人攻取利善，以先祖但的名改名為但","19:47–48"],["業","分完了地業，以色列人把地給嫩的兒子約書亞為業","19:49–51"]],
       pic: "一座帳幕的門口，一位祭司和一位領袖站在前面；他們身後一張地圖已經分完，領袖最後才接過屬於自己的小小一塊。" },
  20: { ask: ["長老們聽了殺人者的說明以後，要怎樣待他？",4,4], cloze: ["收進城裡","住在他們中間"],
       keys: [["逃","為自己設立逃城，使無心而誤殺人的可以逃到那裡","20:1–3"],["聽","在城門口將事說給長老聽，站在會眾面前聽審判","20:4–6"],["城","分定六座城，為以色列人和寄居的外人","20:7–9"]],
       pic: "一座城的門口，有人氣喘吁吁地跑來；城門口的長老們伸出手，把他迎進門內，遠處的追趕者停下了腳步。" },
  21: { ask: ["耶和華應許賜福以色列家的話，應驗了多少？",45,45], cloze: ["一句也沒有落空","都應驗了"],
       keys: [["求","利未人的族長向約書亞求耶和華藉摩西所吩咐的城邑","21:1–3"],["城","利未人所得的城，共四十八座，並有屬城的郊野","21:4–42"],["驗","耶和華應許的話一句也沒有落空，都應驗了","21:43–45"]],
       pic: "一張長長的桌子，上面放著一捲寫滿應許的書卷；每一行字的旁邊都蓋了一個「成就」的記號。" },
  22: { ask: ["這座壇起名叫甚麼？意思是甚麼？",34,34], cloze: ["證明","耶和華是神"],
       keys: [["壇","河東的支派築了一座壇，其他支派聽見就聚集","22:10–12"],["問","先打發非尼哈去問：這犯的是甚麼罪呢","22:13–20"],["證","壇起名叫證壇，意思是在我們中間證明耶和華是神","22:21–34"]],
       pic: "河邊一座高大的壇，兩邊的人隔著河對望；有人伸出手要握，不是舉起兵器；壇旁立了一塊石頭，上面刻著：耶和華是神。" },
  23: { ask: ["約書亞囑咐長老們，要照著到今日所行的，專靠誰？",8,8], cloze: ["到今日所行","專靠"],
       keys: [["老","約書亞年紀老邁，召了長老、族長、審判官和官長","23:1–5"],["專","大大壯膽，謹守遵行律法書，專靠耶和華，愛耶和華","23:6–11"],["網","若與剩下的國民聯絡，他們要成為網羅、機檻","23:12–16"]],
       pic: "一位白髮的老人，雙手搭在眼前年輕人的肩上，慢慢地說話；他們身後的地平線上，有一道網，像在提醒甚麼。" },
  24: { ask: ["約書亞宣告他和他全家要事奉誰？",15,15], cloze: ["我和我家","必定事奉"],
       keys: [["憶","約書亞回顧神從亞伯拉罕到進迦南所行的大事","24:1–13"],["選","今日就可以選擇所要事奉的：至於我和我家，必定事奉耶和華","24:14–24"],["約","在示劍立約，把話寫在律法書上，立石頭作見證","24:25–33"]],
       pic: "一個十字路口，一位白髮的老人站在路中央，一手指向通往光亮的路；他身後的家人都跟著點頭。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^書/, '約書亞記 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '約書亞記 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【約書亞記 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321約書亞記講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
