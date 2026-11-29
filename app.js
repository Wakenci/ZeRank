/* ZeRank standalone static version — prototype only. No server. Data in localStorage. */
const $=s=>document.querySelector(s);
const STATS=["Strength","Endurance","Knowledge","Focus","Discipline","Charisma"];
const CLASSES=[
 {id:"scholar",name:"Scholar",logo:"✦",focus:["Knowledge","Focus"],desc:{en:"Deep learning and sharp thinking.",id:"Belajar mendalam dan berpikir tajam."}},
 {id:"athlete",name:"Athlete",logo:"▲",focus:["Strength","Endurance"],desc:{en:"Body, stamina and physical power.",id:"Tubuh, stamina, dan kekuatan fisik."}},
 {id:"diplomat",name:"Diplomat",logo:"◆",focus:["Charisma","Focus"],desc:{en:"People, words and influence.",id:"Orang, kata-kata, dan pengaruh."}},
 {id:"creator",name:"Creator",logo:"✎",focus:["Knowledge","Charisma"],desc:{en:"Making new things and ideas.",id:"Membuat hal dan ide baru."}},
 {id:"strategist",name:"Strategist",logo:"♞",focus:["Focus","Discipline"],desc:{en:"Planning, tactics and decisions.",id:"Perencanaan, taktik, dan keputusan."}},
 {id:"builder",name:"Builder",logo:"⬢",focus:["Strength","Discipline"],desc:{en:"Building, fixing and finishing.",id:"Membangun, memperbaiki, dan menyelesaikan."}},
 {id:"seeker",name:"Seeker",logo:"◎",focus:["Discipline","Focus"],desc:{en:"Calm, journaling, meditation and growth.",id:"Ketenangan, jurnal, meditasi, dan bertumbuh."}},
 {id:"founder",name:"Founder",logo:"★",focus:["Charisma","Discipline"],desc:{en:"Leading, starting and building ventures.",id:"Memimpin, memulai, dan membangun usaha."}}];
const RANKS=[{r:"G",min:0},{r:"F",min:200},{r:"E",min:500},{r:"D",min:900},{r:"C",min:1400},{r:"B",min:2000},{r:"A",min:2800},{r:"S",min:3800},{r:"SS",min:5000},{r:"SSS",min:6500},{r:"EX",min:9000}];
function rankForXP(xp){let cur=RANKS[0];for(const x of RANKS){if(xp>=x.min)cur=x}return cur.r}
function nextRank(xp){for(const x of RANKS){if(xp<x.min)return x}return null}
const FLAMES=[
 {day:1,name:"Ignis",color:"#ff4d2e",size:64,desc:{en:"Red ember",id:"Bara merah"}},
 {day:10,name:"Pyra",color:"#ff7a1a",size:72,desc:{en:"Orange flame",id:"Api oranye"}},
 {day:30,name:"Solaris",color:"#f5c542",size:80,desc:{en:"Golden flame",id:"Api emas"}},
 {day:50,name:"Nova",color:"#ffffff",size:88,desc:{en:"White-hot",id:"Putih membara"}},
 {day:100,name:"Astra",color:"#bfe6ff",size:96,desc:{en:"Pale blue",id:"Biru pucat"}},
 {day:500,name:"Vega",color:"#3b82f6",size:104,desc:{en:"Blue flame",id:"Api biru"}},
 {day:1000,name:"Aeternum",color:"#00e5ff",size:116,desc:{en:"Azure inferno",id:"Inferno biru"}}];
function flameFor(days){let f=FLAMES[0];for(const x of FLAMES){if(days>=x.day)f=x}return f}
const T={
en:{welcome:"Welcome to ZeRank",sub:"From zero to rank. Start at G.",login:"Login",register:"Create account",email:"Email",password:"Password",name:"Display name",remember:"Remember me",logout:"Logout",forgotNote:"Prototype login only. Passwords are stored locally in this browser, not on a server. Do not reuse a real password.",haveAcc:"Already have an account? Login",noAcc:"No account yet? Create one",start:"Start",next:"Next",back:"Back",skip:"Skip tutorial",finish:"Finish",home:"Home",quests:"Quests",classes:"Classes",friends:"Friends",profile:"Profile",overall:"Overall rank",streak:"Streak",days:"days",recommended:"Recommended for your class",forClass:"Quests for your class",cross:"Think like another class",crossDesc:"Try a quest from another class. Training outside your talent is slower, but it builds range.",allQuests:"All quests",aboveRank:"Above your rank",startQuest:"Start",cancel:"Cancel",active:"Quest running",endsIn:"Ends in",early:"Finish early",alreadyDone:"I already did this",warn1t:"Are you sure you finished?",warn1:"This awards XP before the timer ends. Only continue if you really finished the activity.",warn2t:"Are you absolutely sure?",warn2:"No going back. XP will be awarded now.",yesSure:"Yes, I finished",keepGoing:"Keep going",questDone:"Quest complete!",xpEarned:"XP earned",classPage:"All classes",setClass:"Set as my class",changeWarnT:"Change your class?",changeWarn:"Your quiz matched this class to your natural talent. Switching means training against your own grain and progressing more slowly.",keepClass:"Keep my class",changeAnyway:"Change anyway",returnT:"Kembali ke jalan yang sebenarnya",returnMsg:"Welcome back. This is the class your quiz found for you — your natural path. Keep walking it.",rankLadder:"Rank ladder",yourRank:"Your rank",xpToNext:"XP to next rank",exLocked:"EX is locked",exNote:"EX is only for the truly great — the GOAT level. It requires an exam first.",locked:"Locked",addFriend:"Add friend",addByEmail:"Add by email (must already have a ZeRank account on this device)",sendReq:"Send request",incoming:"Incoming requests",outgoing:"Outgoing requests",accept:"Accept",decline:"Decline",chat:"Chat",remove:"Remove friend",removeT:"Remove this friend?",removeMsg:"Removing a friend also deletes the chat with them.",typeMsg:"Type a message…",send:"Send",friendStreak:"Friend streak",yourTurn:"Your turn today — keep the flame alive!",theirTurn:"Their turn today — cheer them on!",bothDone:"Both of you trained today!",tutorial:"Tutorial",replayTut:"Replay tutorial",account:"Account",session:"Session",remembered:"Remembered on this device",notRemembered:"Not remembered (24h session)",language:"Language",flameGallery:"Flame evolution",flameNow:"Your flame",onboardClass:"Class quiz",onboardPlace:"Placement quiz",onboardDone:"Your result",decayNote:"XP decayed after inactivity.",tutorialDone:"Tutorial finished.",noFriends:"No friends yet. Add someone by email to start a shared streak."},
id:{welcome:"Selamat datang di ZeRank",sub:"Dari zero ke rank. Mulai dari G.",login:"Masuk",register:"Buat akun",email:"Email",password:"Password",name:"Nama tampilan",remember:"Ingat saya",logout:"Keluar",forgotNote:"Login prototipe saja. Password disimpan lokal di browser ini, bukan di server. Jangan pakai password asli.",haveAcc:"Sudah punya akun? Masuk",noAcc:"Belum punya akun? Buat akun",start:"Mulai",next:"Lanjut",back:"Kembali",skip:"Lewati tutorial",finish:"Selesai",home:"Home",quests:"Quests",classes:"Classes",friends:"Teman",profile:"Profil",overall:"Rank keseluruhan",streak:"Streak",days:"hari",recommended:"Direkomendasikan untuk class kamu",forClass:"Quest untuk class kamu",cross:"Berpikir seperti class lain",crossDesc:"Coba quest dari class lain. Berlatih di luar bakat memang lebih lambat, tapi membangun jangkauan.",allQuests:"Semua quest",aboveRank:"Di atas rank kamu",startQuest:"Mulai",cancel:"Batal",active:"Quest sedang berjalan",endsIn:"Berakhir dalam",early:"Selesaikan lebih awal",alreadyDone:"Saya sudah menyelesaikan ini",warn1t:"Kamu yakin sudah selesai?",warn1:"Ini memberi XP sebelum timer habis. Lanjutkan hanya kalau kamu benar-benar sudah menyelesaikan aktivitasnya.",warn2t:"Kamu benar-benar yakin?",warn2:"Tidak bisa dibatalkan. XP akan diberikan sekarang.",yesSure:"Ya, saya sudah selesai",keepGoing:"Lanjutkan dulu",questDone:"Quest selesai!",xpEarned:"XP didapat",classPage:"Semua class",setClass:"Jadikan class saya",changeWarnT:"Ganti class?",changeWarn:"Kuis mencocokkan class ini dengan bakat alami kamu. Pindah class berarti berlatih melawan bakat sendiri dan progres lebih lambat.",keepClass:"Pertahankan class saya",changeAnyway:"Tetap ganti",returnT:"Kembali ke jalan yang sebenarnya",returnMsg:"Selamat kembali. Ini class yang ditemukan kuis untukmu — jalan alamimu. Terus jalani.",rankLadder:"Tangga rank",yourRank:"Rank kamu",xpToNext:"XP ke rank berikutnya",exLocked:"EX terkunci",exNote:"EX hanya untuk yang benar-benar hebat — level GOAT. Butuh ujian dulu.",locked:"Terkunci",addFriend:"Tambah teman",addByEmail:"Tambah lewat email (harus sudah punya akun ZeRank di perangkat ini)",sendReq:"Kirim permintaan",incoming:"Permintaan masuk",outgoing:"Permintaan keluar",accept:"Terima",decline:"Tolak",chat:"Chat",remove:"Hapus teman",removeT:"Hapus teman ini?",removeMsg:"Menghapus teman juga menghapus chat dengan mereka.",typeMsg:"Ketik pesan…",send:"Kirim",friendStreak:"Streak teman",yourTurn:"Giliranmu hari ini — jaga apinya!",theirTurn:"Giliran mereka hari ini — beri semangat!",bothDone:"Kalian berdua sudah berlatih hari ini!",tutorial:"Tutorial",replayTut:"Ulangi tutorial",account:"Akun",session:"Sesi",remembered:"Diingat di perangkat ini",notRemembered:"Tidak diingat (sesi 24 jam)",language:"Bahasa",flameGallery:"Evolusi api",flameNow:"Apimu",onboardClass:"Kuis class",onboardPlace:"Kuis penempatan",onboardDone:"Hasilmu",decayNote:"XP berkurang karena tidak aktif.",tutorialDone:"Tutorial selesai.",noFriends:"Belum ada teman. Tambah lewat email untuk mulai streak bersama."}};
let lang=localStorage.getItem("zerank_lang")||"en";
const t=k=>(T[lang]&&T[lang][k])||T.en[k]||k;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "h"+h.toString(36)+"_"+s.length}
function todayStr(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function daysBetween(a,b){return Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/86400000)}
const DBKEY="zerank_standalone_v1";
function loadDB(){try{return JSON.parse(localStorage.getItem(DBKEY))||{users:{},session:null}}catch(e){return{users:{},session:null}}}
function saveDB(){localStorage.setItem(DBKEY,JSON.stringify(db))}
let db=loadDB();
function currentUser(){if(!db.session)return null;if(new Date(db.session.expiresAt)<new Date()){db.session=null;saveDB();return null}return db.users[db.session.email]||null}
function newUser(email,pass,name){const stats={};STATS.forEach(s=>stats[s]=0);return{email,pass:hash(email+"|"+pass),name:name||email.split("@")[0],lang,classId:null,originClass:null,stats,streak:0,lastActive:null,lastSeen:todayStr(),lastDecay:todayStr(),tutorialDone:false,completed:{},friends:[],chats:{},activeQuest:null,createdAt:todayStr()}}
function Q(id,stat,tier,minutes,xp,en,idn,classId){return{id,stat,tier,minutes,xp,classId:classId||null,title:{en,id:idn}}}
const QUESTS=[
Q("str-push","Strength","G",5,20,"20 push-ups","20 push-up"),
Q("str-squat","Strength","F",10,35,"50 squats","50 squat"),
Q("str-plank","Strength","E",10,50,"Plank 3 minutes","Plank 3 menit"),
Q("str-heavy","Strength","D",20,70,"Strength circuit 20 min","Sirkuit kekuatan 20 mnt"),
Q("end-walk","Endurance","G",15,20,"Walk 30 minutes","Jalan 30 menit"),
Q("end-jog","Endurance","F",20,35,"Jog 20 minutes","Jogging 20 menit"),
Q("end-run","Endurance","E",30,50,"Run 30 minutes","Lari 30 menit"),
Q("end-cycle","Endurance","D",45,70,"Cycle 45 minutes","Bersepeda 45 menit"),
Q("know-read","Knowledge","G",20,20,"Read 20 pages","Baca 20 halaman"),
Q("know-topic","Knowledge","F",30,35,"Learn a new topic","Pelajari topik baru"),
Q("know-notes","Knowledge","E",30,50,"Study and take notes","Belajar dan buat catatan"),
Q("know-teach","Knowledge","D",45,70,"Teach what you learned","Ajarkan yang kamu pelajari"),
Q("foc-deep","Focus","G",25,20,"Deep work 25 minutes","Deep work 25 menit"),
Q("foc-focus","Focus","F",45,35,"Deep work 45 minutes","Deep work 45 menit"),
Q("foc-nophone","Focus","E",60,50,"No phone for 1 hour","Tanpa HP 1 jam"),
Q("foc-mono","Focus","D",90,70,"Single-task 90 minutes","Satu tugas 90 menit"),
Q("dis-wake","Discipline","G",5,20,"Wake up on time","Bangun tepat waktu"),
Q("dis-routine","Discipline","F",15,35,"Morning routine","Rutinitas pagi"),
Q("dis-nojunk","Discipline","E",720,50,"A day without junk food","Sehari tanpa junk food"),
Q("dis-social","Discipline","D",180,70,"Social media fast 3 hours","Puasa medsos 3 jam"),
Q("cha-greet","Charisma","G",10,20,"Greet 3 people warmly","Sapa 3 orang dengan hangat"),
Q("cha-talk","Charisma","F",20,35,"Start a conversation","Mulai percakapan"),
Q("cha-present","Charisma","E",30,50,"Present an idea clearly","Presentasikan ide dengan jelas"),
Q("cha-help","Charisma","D",30,70,"Help someone today","Bantu seseorang hari ini"),
Q("cls-scholar-read","Knowledge","F",40,45,"Scholar reading: analyse a chapter","Bacaan Scholar: analisis satu bab","scholar"),
Q("cls-scholar-focus","Focus","E",45,55,"Scholar focus: write a summary","Fokus Scholar: tulis ringkasan","scholar"),
Q("cls-athlete-tempo","Endurance","F",25,45,"Athlete tempo run","Lari tempo ala Athlete","athlete"),
Q("cls-athlete-circuit","Strength","E",30,55,"Athlete circuit","Sirkuit ala Athlete","athlete"),
Q("cls-diplomat-neg","Charisma","F",25,45,"Diplomat practice: negotiate kindly","Latihan Diplomat: negosiasi santun","diplomat"),
Q("cls-diplomat-listen","Focus","E",30,55,"Diplomat listening: listen fully","Mendengar ala Diplomat: dengarkan penuh","diplomat"),
Q("cls-creator-make","Knowledge","F",40,45,"Creator make: build a small thing","Buatan Creator: buat hal kecil","creator"),
Q("cls-creator-share","Charisma","E",25,55,"Creator share: share your work","Bagikan karya Creator","creator"),
Q("cls-strategist-plan","Focus","F",30,45,"Strategist plan: plan your week","Rencana Strategist: rencanakan minggumu","strategist"),
Q("cls-strategist-chess","Knowledge","E",30,55,"Strategist game: play chess","Permainan Strategist: main catur","strategist"),
Q("cls-builder-fix","Strength","F",30,45,"Builder fix: fix something at home","Perbaiki ala Builder: perbaiki sesuatu","builder"),
Q("cls-builder-build","Discipline","E",60,55,"Builder build: finish a project step","Bangun ala Builder: selesaikan satu langkah","builder"),
Q("cls-seeker-journal","Discipline","F",20,45,"Seeker journal: write 1 page","Jurnal Seeker: tulis 1 halaman","seeker"),
Q("cls-seeker-meditate","Focus","E",20,55,"Seeker meditation 20 min","Meditasi Seeker 20 menit","seeker"),
Q("cls-founder-pitch","Charisma","F",30,45,"Founder pitch: pitch an idea","Pitch Founder: presentasikan ide","founder"),
Q("cls-founder-plan","Discipline","E",45,55,"Founder plan: plan a small venture","Rencana Founder: rencanakan usaha kecil","founder"),
Q("adv-str","Strength","C",40,90,"Advanced strength 40 min","Kekuatan lanjut 40 mnt"),
Q("adv-str2","Strength","A",60,130,"Elite strength 60 min","Kekuatan elite 60 mnt"),
Q("adv-end","Endurance","C",60,90,"Advanced run 60 min","Lari lanjut 60 mnt"),
Q("adv-end2","Endurance","A",90,130,"Elite endurance 90 min","Endurance elite 90 mnt"),
Q("adv-know","Knowledge","C",60,90,"Advanced study 60 min","Belajar lanjut 60 mnt"),
Q("adv-know2","Knowledge","A",120,130,"Elite study 2 hours","Belajar elite 2 jam"),
Q("adv-foc","Focus","C",90,90,"Advanced deep work 90 min","Deep work lanjut 90 mnt"),
Q("adv-foc2","Focus","A",120,130,"Elite focus 2 hours","Fokus elite 2 jam"),
Q("adv-dis","Discipline","C",1440,90,"A full disciplined day","Sehari penuh disiplin"),
Q("adv-dis2","Discipline","A",1440,130,"A full disciplined day, no excuses","Sehari penuh disiplin, tanpa alasan"),
Q("adv-cha","Charisma","C",60,90,"Advanced social: lead a discussion","Sosial lanjut: pimpin diskusi"),
Q("adv-cha2","Charisma","A",90,130,"Elite social: speak in public","Sosial elite: bicara di depan umum")];

// --- quizzes ---
const CLASS_Q=[
 {q:{en:"On a free day, you most enjoy…",id:"Di hari luang, kamu paling suka…"},o:[["scholar","Reading / learning something new"],["athlete","Moving, training or playing sport"],["diplomat","Talking with people"],["creator","Making something"],["strategist","Planning or playing strategy games"],["builder","Fixing / building things"],["seeker","Quiet time, journaling or meditation"],["founder","Starting or organising something"]]},
 {q:{en:"Your friends describe you as…",id:"Temanmu menggambarkanmu sebagai…"},o:[["scholar","Curious and knowledgeable"],["athlete","Energetic and strong"],["diplomat","Warm and persuasive"],["creator","Imaginative"],["strategist","Calm and tactical"],["builder","Practical and reliable"],["seeker","Calm and reflective"],["founder","Ambitious and bold"]]},
 {q:{en:"You learn best by…",id:"Kamu paling cepat belajar dengan…"},o:[["scholar","Reading and studying"],["athlete","Doing it physically"],["diplomat","Discussing with others"],["creator","Trying and making"],["strategist","Analysing patterns"],["builder","Hands-on building"],["seeker","Slow reflection"],["founder","Real projects"]]},
 {q:{en:"Your ideal work is…",id:"Pekerjaan idealmu adalah…"},o:[["scholar","Research / teaching"],["athlete","Sport / fitness"],["diplomat","People / negotiation"],["creator","Art / design / writing"],["strategist","Planning / analysis"],["builder","Craft / engineering"],["seeker","Wellness / guidance"],["founder","Business / startups"]]},
 {q:{en:"Under pressure you…",id:"Di bawah tekanan kamu…"},o:[["scholar","Think and research"],["athlete","Push through physically"],["diplomat","Talk it out"],["creator","Create a new way out"],["strategist","Make a plan"],["builder","Fix it step by step"],["seeker","Breathe and centre yourself"],["founder","Decide and lead"]]},
 {q:{en:"What motivates you most?",id:"Apa yang paling memotivasimu?"},o:[["scholar","Understanding"],["athlete","Strength and health"],["diplomat","Connection"],["creator","Expression"],["strategist","Winning smart"],["builder","Finished work"],["seeker","Inner peace"],["founder","Impact and freedom"]]},
 {q:{en:"Your strength is…",id:"Kekuatanmu adalah…"},o:[["scholar","Knowledge"],["athlete","Endurance"],["diplomat","Charisma"],["creator","Imagination"],["strategist","Focus"],["builder","Discipline"],["seeker","Patience"],["founder","Leadership"]]},
 {q:{en:"Pick a motto:",id:"Pilih moto:"},o:[["scholar","Knowledge is power"],["athlete","Strong body, strong mind"],["diplomat","Words build bridges"],["creator","Make it real"],["strategist","Think before you move"],["builder","Build it to last"],["seeker","Stillness is strength"],["founder","Start before you are ready"]]}];
const PLACE_Q=[
 {stat:"Strength",q:{en:"How many push-ups can you do in a row?",id:"Berapa push-up berturut-turut yang bisa kamu lakukan?"},o:[0,1,2,3]},
 {stat:"Strength",q:{en:"How often do you train strength?",id:"Seberapa sering kamu latihan kekuatan?"},o:[0,1,2,3]},
 {stat:"Endurance",q:{en:"How far can you run without stopping?",id:"Seberapa jauh kamu bisa lari tanpa berhenti?"},o:[0,1,2,3]},
 {stat:"Endurance",q:{en:"How often do you do cardio?",id:"Seberapa sering kamu kardio?"},o:[0,1,2,3]},
 {stat:"Knowledge",q:{en:"How much do you read / study each week?",id:"Seberapa banyak kamu membaca / belajar tiap minggu?"},o:[0,1,2,3]},
 {stat:"Knowledge",q:{en:"How often do you learn a new topic?",id:"Seberapa sering kamu mempelajari topik baru?"},o:[0,1,2,3]},
 {stat:"Focus",q:{en:"How long can you do deep work without distraction?",id:"Berapa lama kamu bisa deep work tanpa distraksi?"},o:[0,1,2,3]},
 {stat:"Focus",q:{en:"How often do you finish what you start?",id:"Seberapa sering kamu menyelesaikan yang kamu mulai?"},o:[0,1,2,3]},
 {stat:"Discipline",q:{en:"How consistent is your daily routine?",id:"Seberapa konsisten rutinitas harianmu?"},o:[0,1,2,3]},
 {stat:"Discipline",q:{en:"How often do you keep promises to yourself?",id:"Seberapa sering kamu menepati janji pada dirimu sendiri?"},o:[0,1,2,3]},
 {stat:"Charisma",q:{en:"How comfortable are you speaking to strangers?",id:"Seberapa nyaman kamu berbicara dengan orang asing?"},o:[0,1,2,3]},
 {stat:"Charisma",q:{en:"How often do you lead a group or conversation?",id:"Seberapa sering kamu memimpin kelompok atau percakapan?"},o:[0,1,2,3]}];
const PLACE_LABELS={en:["Not yet","A little","Quite a lot","A lot / easily"],id:["Belum","Sedikit","Cukup banyak","Banyak / mudah"]};
let tab="home", chatWith=null, quizState=null;
function totalXP(u){return STATS.reduce((a,s)=>a+u.stats[s],0)}
function applyDecay(u){const today=todayStr();if(!u.lastSeen)u.lastSeen=today;const d=daysBetween(u.lastSeen,today);if(d>2){const f=Math.pow(0.97,d-2);STATS.forEach(s=>u.stats[s]=Math.max(0,Math.floor(u.stats[s]*f)));u.lastDecay=today;saveDB();return true} u.lastSeen=today;saveDB();return false}
function completedToday(u){return (u.completed[todayStr()]||[])}
function markCompleted(u,questId){const day=todayStr();if(!u.completed[day])u.completed[day]=[];if(!u.completed[day].includes(questId))u.completed[day].push(questId);
 if(u.lastActive===day){} else if(u.lastActive&&daysBetween(u.lastActive,day)===1){u.streak+=1}else{u.streak=1}
 u.lastActive=day; u.lastSeen=day;
 u.friends.forEach(fr=>{if(fr.status!=="accepted")return;const other=db.users[fr.email];if(!other)return;const otherDone=(other.completed[day]||[]).length>0;if(otherDone&&fr.lastBothDate!==day){fr.friendStreak=(fr.friendStreak||0)+1;fr.lastBothDate=day;const ofr=other.friends.find(x=>x.email===u.email);if(ofr){ofr.friendStreak=fr.friendStreak;ofr.lastBothDate=day}}});
 saveDB()}
function modal(html){$("#modalRoot").innerHTML='<div class="modal" onclick="if(event.target===this)closeModal()"><div class="modal-box">'+html+"</div></div>"}
function closeModal(){$("#modalRoot").innerHTML=""}
function toast(msg){modal('<h3>'+esc(msg)+'</h3><div class="btnrow"><button class="btn" onclick="closeModal()">OK</button></div>')}
function confirm2(title,body,okLabel,onOk){window._onOk=onOk;modal('<h3>'+esc(title)+'</h3><p class="muted">'+esc(body)+'</p><div class="btnrow"><button class="btn" onclick="window._onOk()">'+esc(okLabel)+'</button><button class="btn secondary" onclick="closeModal()">'+esc(t("keepGoing"))+'</button></div>')}
function render(){const u=currentUser();$("#logoutBtn").classList.toggle("hidden",!u);document.querySelectorAll("#langEn,#langId").forEach(b=>b.classList.remove("active"));const lb=lang==="id"?$("#langId"):$("#langEn");if(lb)lb.classList.add("active");
 if(!u){renderAuth();return}
 if(!u.classId){renderOnboarding();return}
 applyDecay(u); renderTabs(); if(tab==="home")renderHome(); else if(tab==="quests")renderQuests(); else if(tab==="classes")renderClasses(); else if(tab==="friends")renderFriends(); else renderProfile();
 if(!u.tutorialDone&&!$("#modalRoot").innerHTML){showTutorial(0)}}
function renderTabs(){const items=[["home",t("home")],["quests",t("quests")],["classes",t("classes")],["friends",t("friends")],["profile",t("profile")]];const u=currentUser();let unread=0;if(u){u.friends.forEach(f=>{if(f.status==="accepted"){const c=u.chats[f.email]||[];unread+=c.filter(m=>m.from===f.email&&!m.read).length}})}
 const html=items.map(([k,label])=>'<button class="tabbtn '+(tab===k?"active":"")+'" onclick="setTab(\''+k+'\')">'+esc(label)+(k==="friends"&&unread?'<span class="badge-dot">'+unread+'</span>':"")+'</button>').join("");
 $("#topTabs").innerHTML=html; $("#bottomTabs").innerHTML=html;}
function setTab(k){tab=k;chatWith=null;render()}
let authMode="login";
function renderAuth(){tab="home";$("#topTabs").innerHTML="";$("#bottomTabs").innerHTML="";const isLogin=authMode==="login";
 $("#app").innerHTML='<div class="card" style="max-width:520px;margin:20px auto"><h2>'+esc(t("welcome"))+'</h2><p class="muted">'+esc(t("sub"))+'</p>'
 +'<div class="btnrow"><button class="btn '+(isLogin?"":"secondary")+'" onclick="setAuthMode(\'login\')">'+esc(t("login"))+'</button><button class="btn '+(!isLogin?"":"secondary")+'" onclick="setAuthMode(\'register\')">'+esc(t("register"))+'</button></div>'
 +(isLogin?"":'<div class="field"><label>'+esc(t("name"))+'</label><input id="authName" placeholder="Rez"></div>')
 +'<div class="field"><label>'+esc(t("email"))+'</label><input id="authEmail" type="email" placeholder="you@example.com"></div>'
 +'<div class="field"><label>'+esc(t("password"))+'</label><input id="authPass" type="password" placeholder="••••••••"></div>'
 +'<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="rememberMe" checked> '+esc(t("remember"))+'</label>'
 +'<div class="btnrow"><button class="btn" onclick="doAuth()">'+esc(isLogin?t("login"):t("register"))+'</button></div>'
 +'<p class="small" id="authErr" style="color:#ff8a80"></p><p class="small">'+esc(t("forgotNote"))+'</p></div>';}
function setAuthMode(m){authMode=m;renderAuth()}
function doAuth(){const email=($("#authEmail").value||"").trim().toLowerCase(),pass=$("#authPass").value||"",name=($("#authName")?$("#authName").value:"")||"",rem=$("#rememberMe").checked;const err=$("#authErr");
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent=lang==="id"?"Email tidak valid.":"Invalid email.";return}
 if(pass.length<6){err.textContent=lang==="id"?"Password minimal 6 karakter.":"Password must be at least 6 characters.";return}
 if(authMode==="register"){if(db.users[email]){err.textContent=lang==="id"?"Email sudah terdaftar. Coba login.":"Email already registered. Try login.";return}db.users[email]=newUser(email,pass,name);saveDB()}
 else{const u=db.users[email];if(!u||u.pass!==hash(email+"|"+pass)){err.textContent=lang==="id"?"Email atau password salah.":"Invalid email or password.";return}}
 const days=rem?90:1;const exp=new Date(Date.now()+days*86400000);db.session={email,expiresAt:exp.toISOString(),remember:rem};saveDB();render()}
function doLogout(){db.session=null;saveDB();render()}
function renderOnboarding(){if(!quizState)quizState={step:0,classScores:{},place:{},classId:null};
 $("#topTabs").innerHTML="";$("#bottomTabs").innerHTML="";
 if(quizState.step<8){const q=CLASS_Q[quizState.step];$("#app").innerHTML='<div class="card" style="max-width:640px;margin:20px auto"><p class="small">'+esc(t("onboardClass"))+' — '+(quizState.step+1)+'/8</p><h2>'+esc(q.q[lang]||q.q.en)+'</h2>'+q.o.map(([cid,label])=>'<button class="quizopt" onclick="answerClass(\''+cid+'\')">'+esc(label)+'</button>').join("")+'</div>';return}
 if(quizState.step<20){const i=quizState.step-8,q=PLACE_Q[i];$("#app").innerHTML='<div class="card" style="max-width:640px;margin:20px auto"><p class="small">'+esc(t("onboardPlace"))+' — '+(i+1)+'/12</p><h2>'+esc(q.q[lang]||q.q.en)+'</h2>'+PLACE_LABELS[lang].map((l,idx)=>'<button class="quizopt" onclick="answerPlace('+i+','+idx+')">'+esc(l)+'</button>').join("")+'</div>';return}
 const u=currentUser();$("#app").innerHTML='<div class="card center" style="max-width:640px;margin:20px auto"><h2>'+esc(t("onboardDone"))+'</h2><p>'+esc(u.classId?CLASSES.find(c=>c.id===u.classId).name:"")+' • '+esc(t("overall"))+': <b>'+rankForXP(totalXP(u))+'</b></p><div class="btnrow" style="justify-content:center"><button class="btn" onclick="finishOnboarding()">'+esc(t("start"))+'</button></div></div>';}
function answerClass(cid){quizState.classScores[cid]=(quizState.classScores[cid]||0)+1;quizState.step++;render()}
function answerPlace(i,val){const q=PLACE_Q[i];quizState.place[q.stat]=(quizState.place[q.stat]||0)+val;quizState.step++;if(quizState.step===20){const u=currentUser();let best=null,bestN=-1;Object.entries(quizState.classScores).forEach(([k,v])=>{if(v>bestN){bestN=v;best=k}});u.classId=best;u.originClass=best;STATS.forEach(s=>{const total=quizState.place[s]||0;u.stats[s]=200+total*120});saveDB()}render()}
function finishOnboarding(){render();showTutorial(0)}
const TUT=[
 {t:{en:"What is ZeRank?",id:"Apa itu ZeRank?"},b:{en:"ZeRank turns self-improvement into ranks. You get a class from a quiz, 6 stats, and an overall rank from G to EX.",id:"ZeRank mengubah pengembangan diri menjadi rank. Kamu dapat class dari kuis, 6 stat, dan rank keseluruhan dari G sampai EX."}},
 {t:{en:"Quests and timers",id:"Quest dan timer"},b:{en:"Start a quest and its timer runs. Only 1 quest at a time. XP arrives automatically when time ends. Finishing early needs 2 warnings.",id:"Mulai quest dan timernya berjalan. Hanya 1 quest dalam satu waktu. XP masuk otomatis saat waktu habis. Selesai lebih awal butuh 2 peringatan."}},
 {t:{en:"Rank ladder and locked EX",id:"Tangga rank dan EX terkunci"},b:{en:"Tap any rank to open the ladder: your position, XP to the next rank, and EX locked at the top. EX needs an exam.",id:"Pencet rank mana pun untuk membuka tangga: posisimu, XP ke rank berikutnya, dan EX yang terkunci di puncak. EX butuh ujian."}},
 {t:{en:"Class is your talent",id:"Class adalah bakatmu"},b:{en:"Your class is your natural talent from the quiz. Recommended quests train its 2 focus stats. Changing class warns you — returning to your origin class does not.",id:"Class adalah bakat alamimu dari kuis. Quest yang direkomendasikan melatih 2 stat fokusnya. Ganti class ada peringatan — kembali ke class asal tidak."}},
 {t:{en:"Streak, decay, tabs and friends",id:"Streak, decay, tab, dan teman"},b:{en:"Train daily to keep your streak and flame. XP decays 3% per day after 2 inactive days. Use the 5 tabs: Home, Quests, Classes, Friends, Profile. Add friends, build a shared streak, and chat.",id:"Berlatih tiap hari untuk menjaga streak dan apimu. XP berkurang 3% per hari setelah 2 hari tidak aktif. Gunakan 5 tab: Home, Quests, Classes, Friends, Profile. Tambah teman, bangun streak bersama, dan chat."}}];
function showTutorial(i){const step=TUT[i];modal('<p class="small">'+esc(t("tutorial"))+' — '+(i+1)+'/5</p><h3>'+esc(step.t[lang]||step.t.en)+'</h3><p class="muted">'+esc(step.b[lang]||step.b.en)+'</p><div style="margin:10px 0">'+TUT.map((_,j)=>'<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:'+(j===i?"#7c5cff":"#2a3246")+' ;margin-right:6px"></span>').join("")+'</div><div class="btnrow">'+(i>0?'<button class="btn secondary" onclick="showTutorial('+(i-1)+')">'+esc(t("back"))+'</button>':"")+(i<4?'<button class="btn" onclick="showTutorial('+(i+1)+')">'+esc(t("next"))+'</button>':'<button class="btn" onclick="endTutorial()">'+esc(t("finish"))+'</button>')+'<button class="btn ghost" onclick="endTutorial()">'+esc(t("skip"))+'</button></div>')}
function endTutorial(){const u=currentUser();if(u){u.tutorialDone=true;saveDB()}closeModal();render()}

// --- home ---
function rankBadge(r){return '<span class="rankbadge rank-'+r+'">'+r+'</span>'}
function renderHome(){const u=currentUser();const tot=totalXP(u),or=rankForXP(tot);const fl=flameFor(u.streak);const cls=CLASSES.find(c=>c.id===u.classId);
 const rec=QUESTS.filter(q=>cls.focus.includes(q.stat)).slice(0,4);
 $("#app").innerHTML='<div class="grid2"><div><div class="card center"><div class="rankring rank-'+or+'" onclick="showLadder()"><div style="font-size:36px;font-weight:900">'+or+'</div><div class="small">'+esc(t("overall"))+'</div></div><h2>'+esc(u.name)+' • '+esc(cls.name)+'</h2><p class="muted">'+esc(t("streak"))+': <b>'+u.streak+' '+esc(t("days"))+'</b> • '+tot+' XP</p><div><span class="flame" style="color:'+fl.color+';font-size:'+fl.size+'px">🔥</span><div><b>'+fl.name+'</b> <span class="muted">— '+esc(fl.desc[lang]||fl.desc.en)+'</span></div></div></div>'
 +'<div class="card"><h3>'+esc(t("flameGallery"))+'</h3>'+FLAMES.map(f=>{const unlocked=u.streak>=f.day;return '<div style="display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #232a3d"><span class="flame small '+(unlocked?"":"locked")+'" style="color:'+f.color+'">🔥</span><div><b>'+f.name+'</b> <span class="muted">— '+esc(t("streak"))+' '+f.day+' '+esc(t("days"))+'</span>'+(unlocked?"":' <span class="tag">🔒 '+esc(t("locked"))+'</span>')+'</div></div>'}).join("")+'</div></div>'
 +'<div><div class="card"><h3>'+esc(t("recommended"))+'</h3>'+rec.map(questCard).join("")+'</div><div class="card"><h3>'+esc(t("overall"))+'</h3>'+STATS.map(s=>{const xp=u.stats[s],r=rankForXP(xp),nx=nextRank(xp);return '<div class="statrow" onclick="showLadder(\''+s+'\')"><div style="flex:1"><b>'+s+'</b> <span class="muted">'+xp+' XP'+(nx?' • '+nx.min+' XP → '+nx.r:'')+'</span><div class="bar"><i style="width:'+Math.min(100,xp/65)+'%"></i></div></div>'+rankBadge(r)+'</div>'}).join("")+'</div></div></div>';
 tickActive();}
function questCard(q){const u=currentUser();const done=completedToday(u).includes(q.id);const myRank=rankForXP(u.stats[q.stat]);const tierIdx=RANKS.findIndex(x=>x.r===q.tier),myIdx=RANKS.findIndex(x=>x.r===myRank);const above=tierIdx>myIdx;const active=u.activeQuest&&u.activeQuest.questId===q.id;
 return '<div class="quest"><b>'+esc(q.title[lang]||q.title.en)+'</b><div class="meta"><span class="tag">'+q.stat+'</span><span class="tag">Tier '+q.tier+'</span><span class="tag">'+q.minutes+' min</span><span class="tag">+'+q.xp+' XP</span>'+(q.classId?'<span class="tag">'+esc(CLASSES.find(c=>c.id===q.classId).name)+'</span>':"")+(above?'<span class="tag">'+esc(t("aboveRank"))+'</span>':"")+'</div><div class="btnrow">'+(done?'<span class="tag">✓ '+esc(t("questDone"))+'</span>':active?'<span class="tag">'+esc(t("active"))+' — <span data-countdown></span></span> <button class="btn secondary" onclick="cancelQuest()">'+esc(t("cancel"))+'</button> <button class="btn ghost" onclick="earlyFinish1(\''+q.id+'\')">'+esc(t("early"))+'</button>':'<button class="btn" onclick="startQuest(\''+q.id+'\')"> '+esc(t("startQuest"))+'</button>')+'</div></div>'}
function renderQuests(){const u=currentUser();const cls=CLASSES.find(c=>c.id===u.classId);const myQuests=QUESTS.filter(q=>!q.classId||q.classId===u.classId);const cross=QUESTS.filter(q=>q.classId&&q.classId!==u.classId);
 $("#app").innerHTML='<div class="card"><h2>'+esc(t("quests"))+'</h2><p class="muted">'+esc(t("forClass"))+': <b>'+esc(cls.name)+'</b> — '+esc(cls.focus.join(" + "))+'</p></div><div class="card"><h3>'+esc(t("recommended"))+'</h3>'+QUESTS.filter(q=>cls.focus.includes(q.stat)&&(!q.classId||q.classId===u.classId)).slice(0,6).map(questCard).join("")+'</div><div class="card"><h3>'+esc(t("cross"))+'</h3><p class="muted">'+esc(t("crossDesc"))+'</p>'+cross.map(questCard).join("")+'</div><div class="card"><h3>'+esc(t("allQuests"))+' ('+QUESTS.length+')</h3>'+QUESTS.map(questCard).join("")+'</div>';tickActive()}
function startQuest(id){const u=currentUser();if(u.activeQuest){toast(t("active"));return}if(completedToday(u).includes(id))return;const q=QUESTS.find(x=>x.id===id);u.activeQuest={questId:id,endsAt:Date.now()+q.minutes*60000,startedAt:Date.now()};saveDB();render()}
function cancelQuest(){const u=currentUser();u.activeQuest=null;saveDB();render()}
function earlyFinish1(id){confirm2(t("warn1t"),t("warn1"),t("yesSure"),()=>earlyFinish2(id))}
function earlyFinish2(id){confirm2(t("warn2t"),t("warn2"),t("yesSure"),()=>finishQuest(id,true))}
function finishQuest(id,early){const u=currentUser();const q=QUESTS.find(x=>x.id===id);if(!q)return;if(completedToday(u).includes(id)){u.activeQuest=null;saveDB();render();return}u.stats[q.stat]+=q.xp;markCompleted(u,id);u.activeQuest=null;saveDB();closeModal();toast(t("questDone")+" +"+q.xp+" XP — "+q.stat);render()}
function tickActive(){const u=currentUser();if(!u||!u.activeQuest)return;const q=QUESTS.find(x=>x.id===u.activeQuest.questId);if(!q)return;const iv=setInterval(()=>{const uu=currentUser();if(!uu||!uu.activeQuest){clearInterval(iv);return}const left=uu.activeQuest.endsAt-Date.now();document.querySelectorAll("[data-countdown]").forEach(el=>{const s=Math.max(0,Math.floor(left/1000));el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")});if(left<=0){clearInterval(iv);finishQuest(q.id,false)}},1000)}
// --- rank ladder ---
function showLadder(stat){const u=currentUser();const xp=stat?u.stats[stat]:totalXP(u);const cur=stat?rankForXP(u.stats[stat]):rankForXP(totalXP(u));const nx=nextRank(xp);
 modal('<h3>'+esc(t("rankLadder"))+(stat?" — "+stat:"")+'</h3><p>'+esc(t("yourRank"))+': <b>'+cur+'</b> • '+xp+' XP'+(nx?' • '+esc(t("xpToNext"))+': '+(nx.min-xp)+' XP → '+nx.r:'')+'</p>'+RANKS.map(x=>{const isCur=x.r===cur;return '<div class="statrow" style="cursor:default"><div><b>'+x.r+'</b> <span class="muted">'+x.min+' XP'+(x.r==="EX"?" • "+esc(t("exLocked")):"")+'</span>'+(x.r==="EX"?'<div class="small">'+esc(t("exNote"))+'</div>':"")+'</div>'+rankBadge(x.r)+(isCur?' <span class="tag">← '+esc(t("yourRank"))+'</span>':"")+'</div>'}).join("")+'<div class="btnrow"><button class="btn" onclick="closeModal()">OK</button></div>')}
// --- classes ---
function renderClasses(){const u=currentUser();$("#app").innerHTML='<div class="card"><h2>'+esc(t("classPage"))+'</h2><p class="muted">'+esc(t("forClass"))+'</p></div><div class="classgrid">'+CLASSES.map(c=>{const isMine=u.classId===c.id,isOrigin=u.originClass===c.id;const qs=QUESTS.filter(q=>q.classId===c.id);return '<div class="card"><div style="display:flex;gap:10px;align-items:center"><div class="classlogo">'+c.logo+'</div><div><b>'+c.name+'</b>'+(isMine?' <span class="tag">✓</span>':"")+(isOrigin?' <span class="tag">origin</span>':"")+'<div class="small">'+esc(c.desc[lang]||c.desc.en)+'</div><div class="small">Focus: '+c.focus.join(" + ")+'</div></div></div><div class="small" style="margin-top:8px">'+qs.map(q=>esc(q.title[lang]||q.title.en)).join(" • ")+'</div><div class="btnrow">'+(isMine?"":'<button class="btn secondary" onclick="requestClassChange(\''+c.id+'\')">'+esc(t("setClass"))+'</button>')+'</div></div>'}).join("")+'</div>'}
function requestClassChange(target){const u=currentUser();if(target===u.originClass){modal('<h3>'+esc(t("returnT"))+'</h3><p class="muted">'+esc(t("returnMsg"))+'</p><div class="btnrow"><button class="btn" onclick="applyClassChange(\''+target+'\')">'+esc(t("start"))+'</button><button class="btn secondary" onclick="closeModal()">'+esc(t("cancel"))+'</button></div>');return}
 modal('<h3>'+esc(t("changeWarnT"))+'</h3><p class="muted">'+esc(t("changeWarn"))+'</p><div class="btnrow"><button class="btn secondary" onclick="closeModal()">'+esc(t("keepClass"))+'</button><button class="btn" onclick="applyClassChange(\''+target+'\')">'+esc(t("changeAnyway"))+'</button></div>')}
function applyClassChange(target){const u=currentUser();u.classId=target;saveDB();closeModal();render()}
// --- friends ---
function renderFriends(){const u=currentUser();const accepted=u.friends.filter(f=>f.status==="accepted");const incoming=u.friends.filter(f=>f.status==="pending_in");const outgoing=u.friends.filter(f=>f.status==="pending_out");
 let html='<div class="card"><h2>'+esc(t("friends"))+'</h2><p class="muted">'+esc(t("addByEmail"))+'</p><div class="field"><input id="friendEmail" type="email" placeholder="friend@example.com"></div><div class="btnrow"><button class="btn" onclick="addFriend()">'+esc(t("addFriend"))+'</button></div><p class="small" id="friendErr" style="color:#ff8a80"></p></div>';
 if(incoming.length)html+='<div class="card"><h3>'+esc(t("incoming"))+'</h3>'+incoming.map(f=>friendRow(f,true)).join("")+'</div>';
 if(outgoing.length)html+='<div class="card"><h3>'+esc(t("outgoing"))+'</h3>'+outgoing.map(f=>'<div class="quest"><b>'+esc(f.email)+'</b><div class="btnrow"><button class="btn secondary" onclick="cancelFriendReq(\''+esc(f.email)+'\')">'+esc(t("cancel"))+'</button></div></div>').join("")+'</div>';
 html+='<div class="card"><h3>'+esc(t("friends"))+'</h3>'+(accepted.length?accepted.map(f=>friendRow(f,false)).join(""):'<p class="muted">'+esc(t("noFriends"))+'</p>')+'</div>';
 if(chatWith){const f=accepted.find(x=>x.email===chatWith);if(f)html+=chatHtml(f)}
 $("#app").innerHTML=html;}
function friendRow(f,isIncoming){const other=db.users[f.email];const name=other?other.name:f.email;const cls=other?CLASSES.find(c=>c.id===other.classId):null;const u=currentUser();const unread=(u.chats[f.email]||[]).filter(m=>m.from===f.email&&!m.read).length;const today=todayStr();const bothDone=(u.completed[today]||[]).length>0&&other&&((other.completed[today]||[]).length>0);const myDone=(u.completed[today]||[]).length>0;
 return '<div class="quest"><b>'+esc(name)+'</b> <span class="muted">'+esc(f.email)+'</span>'+(cls?' <span class="tag">'+esc(cls.name)+'</span>':"")+(other?' <span class="tag">'+rankForXP(totalXP(other))+' • '+totalXP(other)+' XP</span>':"")+'<div class="meta"><span class="tag">🔥 '+esc(t("friendStreak"))+': '+(f.friendStreak||0)+'</span><span class="tag">'+esc(t("streak"))+': '+(other?other.streak:0)+'</span></div><p class="small">'+(bothDone?esc(t("bothDone")):myDone?esc(t("theirTurn")):esc(t("yourTurn")))+'</p><div class="btnrow">'+(isIncoming?'<button class="btn" onclick="respondFriend(\''+esc(f.email)+'\',true)">'+esc(t("accept"))+'</button><button class="btn secondary" onclick="respondFriend(\''+esc(f.email)+'\',false)">'+esc(t("decline"))+'</button>':'<button class="btn" onclick="openChat(\''+esc(f.email)+'\')">'+esc(t("chat"))+(unread?' ('+unread+')':"")+'</button><button class="btn danger" onclick="removeFriendAsk(\''+esc(f.email)+'\')">'+esc(t("remove"))+'</button>')+'</div></div>'}
function addFriend(){const u=currentUser();const email=($("#friendEmail").value||"").trim().toLowerCase();const err=$("#friendErr");if(email===u.email){err.textContent=lang==="id"?"Tidak bisa menambah diri sendiri.":"You cannot add yourself.";return}const other=db.users[email];if(!other){err.textContent=lang==="id"?"Belum ada akun ZeRank dengan email itu di perangkat ini.":"No ZeRank account uses that email yet on this device.";return}if(u.friends.find(f=>f.email===email)){err.textContent=lang==="id"?"Sudah berteman / sudah ada permintaan.":"You are already friends / request already sent.";return}u.friends.push({email,status:"pending_out",friendStreak:0,lastBothDate:null});other.friends.push({email:u.email,status:"pending_in",friendStreak:0,lastBothDate:null});saveDB();render()}
function respondFriend(email,accept){const u=currentUser();const other=db.users[email];const mine=u.friends.find(f=>f.email===email);if(accept){mine.status="accepted";const o=other.friends.find(f=>f.email===u.email);if(o)o.status="accepted"}else{u.friends=u.friends.filter(f=>f.email!==email);if(other)other.friends=other.friends.filter(f=>f.email!==u.email)}saveDB();render()}
function cancelFriendReq(email){const u=currentUser();const other=db.users[email];u.friends=u.friends.filter(f=>f.email!==email);if(other)other.friends=other.friends.filter(f=>f.email!==u.email);saveDB();render()}
function removeFriendAsk(email){modal('<h3>'+esc(t("removeT"))+'</h3><p class="muted">'+esc(t("removeMsg"))+'</p><div class="btnrow"><button class="btn danger" onclick="removeFriend(\''+esc(email)+'\')">'+esc(t("remove"))+'</button><button class="btn secondary" onclick="closeModal()">'+esc(t("cancel"))+'</button></div>')}
function removeFriend(email){const u=currentUser();const other=db.users[email];u.friends=u.friends.filter(f=>f.email!==email);delete u.chats[email];if(other){other.friends=other.friends.filter(f=>f.email!==u.email);delete other.chats[u.email]}chatWith=null;saveDB();closeModal();render()}
function openChat(email){chatWith=email;const u=currentUser();(u.chats[email]||[]).forEach(m=>{if(m.from===email)m.read=true});saveDB();render();setTimeout(()=>{const b=$("#chatBox");if(b)b.scrollTop=b.scrollHeight},50)}
function chatHtml(f){const u=currentUser();const msgs=u.chats[f.email]||[];const other=db.users[f.email];
 return '<div class="card"><h3>'+esc(t("chat"))+' — '+esc(other?other.name:f.email)+'</h3><div class="chatbox" id="chatBox">'+(msgs.length?msgs.map(m=>'<div class="msg '+(m.from===u.email?"me":"")+'">'+esc(m.text)+'<div class="small">'+new Date(m.ts).toLocaleTimeString()+'</div></div>').join(""):'<p class="muted">—</p>')+'</div><div style="display:flex;gap:8px;margin-top:10px"><input id="chatInput" placeholder="'+esc(t("typeMsg"))+'" style="flex:1"><button class="btn" onclick="sendChat(\''+esc(f.email)+'\')">'+esc(t("send"))+'</button></div></div>'}
function sendChat(email){const inp=$("#chatInput");const text=(inp.value||"").trim();if(!text)return;const u=currentUser();const other=db.users[email];const msg={from:u.email,text,ts:Date.now(),read:false};if(!u.chats[email])u.chats[email]=[];u.chats[email].push({...msg,read:true});if(other){if(!other.chats[u.email])other.chats[u.email]=[];other.chats[u.email].push(msg)}saveDB();render()}
// --- profile ---
function renderProfile(){const u=currentUser();const s=db.session;$("#app").innerHTML='<div class="card"><h2>'+esc(t("profile"))+'</h2><p><b>'+esc(u.name)+'</b> • '+esc(u.email)+'</p><p class="muted">'+esc(t("account"))+' • '+esc(t("session"))+': '+(s&&s.remember?esc(t("remembered")):esc(t("notRemembered")))+'</p><div class="field"><label>'+esc(t("name"))+'</label><input id="profName" value="'+esc(u.name)+'"></div><div class="field"><label>'+esc(t("language"))+'</label><select id="profLang"><option value="en" '+(lang==="en"?"selected":"")+'>English</option><option value="id" '+(lang==="id"?"selected":"")+'>Bahasa Indonesia</option></select></div><div class="btnrow"><button class="btn" onclick="saveProfile()">Save</button><button class="btn secondary" onclick="showTutorial(0)">'+esc(t("replayTut"))+'</button><button class="btn danger" onclick="doLogout()">'+esc(t("logout"))+'</button></div></div><div class="card"><h3>'+esc(t("classPage"))+'</h3><p class="muted">Class: <b>'+esc(CLASSES.find(c=>c.id===u.classId).name)+'</b> • Origin: <b>'+esc(CLASSES.find(c=>c.id===u.originClass).name)+'</b></p><div class="btnrow"><button class="btn secondary" onclick="setTab(\'classes\')">'+esc(t("classes"))+'</button></div></div>'}
function saveProfile(){const u=currentUser();u.name=$("#profName").value||u.name;const l=$("#profLang").value;lang=l;u.lang=l;localStorage.setItem("zerank_lang",l);saveDB();render()}
// --- init ---
$("#langEn").onclick=()=>{lang="en";localStorage.setItem("zerank_lang","en");const u=currentUser();if(u){u.lang="en";saveDB()}render()};
$("#langId").onclick=()=>{lang="id";localStorage.setItem("zerank_lang","id");const u=currentUser();if(u){u.lang="id";saveDB()}render()};
$("#logoutBtn").onclick=doLogout;
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&$("#chatInput")&&document.activeElement===$("#chatInput"))sendChat(chatWith)});
setInterval(()=>{const u=currentUser();if(u&&u.activeQuest&&Date.now()>=u.activeQuest.endsAt){finishQuest(u.activeQuest.questId,false)}},5000);
render();
