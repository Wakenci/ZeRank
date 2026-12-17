/* ZeRank standalone static version — prototype only. No server. Data in localStorage. */
const $=s=>document.querySelector(s);
const STATS=["Strength","Endurance","Knowledge","Focus","Discipline","Charisma"];
const CLASSES=[
 {id:"scholar",name:"Scholar",color:"#60a5fa",logo:"<svg viewBox=\'0 0 24 24\' width=\'30\' height=\'30\' fill=\'none\' stroke=\'#60a5fa\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M4 19.5A2.5 2.5 0 0 1 6.5 17H20\'/><path d=\'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\'/></svg>",focus:['Knowledge', 'Focus'],desc:{en:"Knowledge is power.",id:"Pengetahuan adalah senjata."}},
 {id:"athlete",name:"Athlete",color:"#f87171",logo:"<svg viewBox=\'0 0 24 24\' width=\'30\' height=\'30\' fill=\'none\' stroke=\'#f87171\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\'/></svg>",focus:['Strength', 'Endurance'],desc:{en:"The body is the proof.",id:"Tubuh adalah buktinya."}},
 {id:"diplomat",name:"Diplomat",color:"#2dd4bf",logo:"<svg viewBox=\'0 0 24 24\' width=\'30\' height=\'30\' fill=\'none\' stroke=\'#2dd4bf\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><circle cx=\'9\' cy=\'12\' r=\'6\'/><circle cx=\'15\' cy=\'12\' r=\'6\'/></svg>",focus:['Charisma', 'Focus'],desc:{en:"Words move people.",id:"Kata-kata menggerakkan orang."}},
 {id:"creator",name:"Creator",color:"#fb923c",logo:"<svg viewBox=\'0 0 24 24\' width=\'30\' height=\'30\' fill=\'none\' stroke=\'#fb923c\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z\'/></svg>",focus:['Knowledge', 'Charisma'],desc:{en:"Make something real.",id:"Buat sesuatu yang nyata."}},
 {id:"strategist",name:"Strategist",color:"#c084fc",logo:"<svg viewBox=\'0 0 24 24\' width=\'30\' height=\'30\' fill=\'none\' stroke=\'#c084fc\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><circle cx=\'12\' cy=\'12\' r=\'10\'/><circle cx=\'12\' cy=\'12\' r=\'6\'/><circle cx=\'12\' cy=\'12\' r=\'2\'/></svg>",focus:['Focus', 'Discipline'],desc:{en:"Ten steps ahead.",id:"Sepuluh langkah di depan."}},
 {id:"builder",name:"Builder",color:"#facc15",logo:"<svg viewBox=\'0 0 24 24\' width=\'30\' height=\'30\' fill=\'none\' stroke=\'#facc15\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><rect x=\'3\' y=\'3\' width=\'18\' height=\'18\' rx=\'2\'/><path d=\'M3 9h18\'/><path d=\'M3 15h18\'/><path d=\'M9 3v18\'/><path d=\'M15 3v18\'/></svg>",focus:['Strength', 'Discipline'],desc:{en:"Built by hand, built to last.",id:"Dibangun dengan tangan, dibangun untuk bertahan."}},
 {id:"seeker",name:"Seeker",color:"#22d3ee",logo:"<svg viewBox=\'0 0 24 24\' width=\'30\' height=\'30\' fill=\'none\' stroke=\'#22d3ee\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M12 3c2 2.5 2 5 0 7-2-2-2-4.5 0-7z\'/><path d=\'M5 8c2.5.5 4 2 4.5 4.5C7 13 5 11.5 5 8z\'/><path d=\'M19 8c-2.5.5-4 2-4.5 4.5 2.5.5 4.5-1 4.5-4.5z\'/><path d=\'M4 16c3 2 5 2 8 2s5 0 8-2\'/></svg>",focus:['Discipline', 'Focus'],desc:{en:"Master the inner game.",id:"Kuasai permainan batin."}},
 {id:"founder",name:"Founder",color:"#f5c542",logo:"<svg viewBox=\'0 0 24 24\' width=\'30\' height=\'30\' fill=\'none\' stroke=\'#f5c542\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M5 21V4\'/><path d=\'M5 4h13l-2.5 4L18 12H5\'/></svg>",focus:['Charisma', 'Discipline'],desc:{en:"Start. Own it.",id:"Mulai. Miliki."}}
];
const RANKS=[{r:"G",min:0},{r:"F",min:500},{r:"E",min:1100},{r:"D",min:1900},{r:"C",min:2900},{r:"B",min:4200},{r:"A",min:5800},{r:"S",min:7800},{r:"SS",min:10300},{r:"SSS",min:13500},{r:"EX",min:19000}];
const OVERALL_RANKS=RANKS.map(x=>({r:x.r,min:x.min*6}));
function rankForLadder(ladder,xp){let cur=ladder[0];for(const x of ladder){if(xp>=x.min)cur=x}return cur.r}
function nextInLadder(ladder,xp){for(const x of ladder){if(xp<x.min)return x}return null}
function rankForXP(xp){return rankForLadder(RANKS,xp)}
function nextRank(xp){return nextInLadder(RANKS,xp)}
function rankForTotal(xp){return rankForLadder(OVERALL_RANKS,xp)}
function nextRankTotal(xp){return nextInLadder(OVERALL_RANKS,xp)}
// Displayed overall rank. EX is exam-locked: it must never appear from XP
// alone, so the display caps at SSS until the user has passed the exam
// (u.examPassed — no exam exists yet, so SSS is the effective max).
// rankForTotal() itself is unchanged: the ladder thresholds still define EX.
function displayOverallRank(u){const r=rankForTotal(totalXP(u));return (r==="EX"&&!u.examPassed)?"SSS":r}
// Displayed per-stat rank (bug fix 3 Dec 2026). EX is exam-locked per
// stat too: a stat at the 19,000 cap still shows SSS until its exam is
// passed (u.exams[stat]). rankForXP() itself is unchanged: the ladder
// thresholds still define EX.
const STAT_XP_CAP=19000;
function displayStatRank(u,stat){const xp=numStat(u.stats&&u.stats[stat]);const r=rankForXP(xp);return (r==="EX"&&!(u.exams&&u.exams[stat]))?"SSS":r}
function classById(id){return CLASSES.find(function(c){return c.id===id})||null}
const NO_CLASS={id:null,name:"—",color:"#8a93a6",focus:[],desc:{en:"No class yet.",id:"Belum ada class."},logo:""};
function addDays(dstr,n){const d=new Date(dstr+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0")}
// Last day the user actually trained: newest VALID training date from the
// completed record and lastActive. Invalid or future dates are ignored,
// never clamped to today — a future lastActive must not read as "trained
// today" and freeze the streak (audit C4). Returns null when there is no
// trustworthy training evidence at all.
function lastTrainDay(u){const t=todayStr();let latest=null;function consider(d){if(!validDayStr(d)||d>t)return;if(!latest||daysBetween(latest,d)>0)latest=d}consider(u.lastActive);if(u.completed)Object.keys(u.completed).forEach(function(d){if(u.completed[d]&&u.completed[d].length)consider(d)});return latest}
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
en:{welcome:"Welcome to ZeRank",sub:"From zero to rank. Start at G.",login:"Login",register:"Create account",email:"Email",password:"Password",name:"Display name",remember:"Remember me",logout:"Logout",forgotNote:"Your account is saved in the cloud, so you can log in from another device. Do not reuse a real password.",haveAcc:"Already have an account? Login",noAcc:"No account yet? Create one",start:"Start",next:"Next",back:"Back",skip:"Skip tutorial",finish:"Finish",home:"Home",quests:"Quests",classes:"Classes",friends:"Friends",profile:"Profile",overall:"Overall rank",streak:"Streak",days:"days",recommended:"Recommended for your class",forClass:"Quests for your class",cross:"Think like another class",crossDesc:"Try a quest from another class. Training outside your talent is slower, but it builds range.",allQuests:"All quests",aboveRank:"Above your rank",startQuest:"Start",cancel:"Cancel",active:"Quest running",endsIn:"Ends in",early:"Finish early",alreadyDone:"I already did this",warn1t:"Are you sure you finished?",warn1:"This awards XP before the timer ends. Only continue if you really finished the activity.",warn2t:"Are you absolutely sure?",warn2:"No going back. XP will be awarded now.",yesSure:"Yes, I finished",keepGoing:"Keep going",questDone:"Quest complete!",xpEarned:"XP earned",classPage:"All classes",setClass:"Set as my class",changeWarnT:"Change your class?",changeWarn:"Your quiz matched this class to your natural talent. Switching means training against your own grain and progressing more slowly.",keepClass:"Keep my class",changeAnyway:"Change anyway",returnT:"Kembali ke jalan yang sebenarnya",returnMsg:"Welcome back. This is the class your quiz found for you — your natural path. Keep walking it.",rankLadder:"Rank ladder",yourRank:"Your rank",xpToNext:"XP to next rank",exLocked:"EX is locked",exNote:"EX is only for the truly great — the GOAT level. It requires an exam first.",locked:"Locked",addFriend:"Add friend",addByEmail:"Add by email (must already have a ZeRank account)",sendReq:"Send request",incoming:"Incoming requests",outgoing:"Outgoing requests",accept:"Accept",decline:"Decline",chat:"Chat",remove:"Remove friend",removeT:"Remove this friend?",removeMsg:"Removing a friend also deletes the chat with them.",typeMsg:"Type a message…",send:"Send",friendStreak:"Friend streak",yourTurn:"Your turn today — keep the flame alive!",theirTurn:"Their turn today — cheer them on!",bothDone:"Both of you trained today!",tutorial:"Tutorial",replayTut:"Replay tutorial",account:"Account",session:"Session",remembered:"Remembered on this device",notRemembered:"Not remembered (24h session)",language:"Language",flameGallery:"Flame evolution",flameNow:"Your flame",onboardClass:"Class quiz",onboardPlace:"Placement quiz",onboardDone:"Your result",daily:"Daily quests",dailyDesc:"Changes every day. Same quest, XP and timer as usual.",photo:"Profile photo",changePhoto:"Change photo",removePhoto:"Remove photo",photoNote:"Your photo is saved with your account, so it shows on other devices too.",decayNote:"XP decayed after inactivity.",tutorialDone:"Tutorial finished.",noFriends:"No friends yet. Add someone by email to start a shared streak.",leaderboard:"Leaderboard",you:"You",noFriendsLb:"No friends on the board yet. Add a friend to compete for the top spot.",bio:"Bio",bioPlaceholder:"Tell friends a little about yourself…",noBio:"No bio yet — write a little about yourself.",bioHint:"Max 200 characters.",totalXp:"Total XP",settings:"Settings",rankStats:"Rank & stats",statMax:"MAX — pass this stat's exam (Ascend) to earn more XP."},
id:{welcome:"Selamat datang di ZeRank",sub:"Dari zero ke rank. Mulai dari G.",login:"Masuk",register:"Buat akun",email:"Email",password:"Password",name:"Nama tampilan",remember:"Ingat saya",logout:"Keluar",forgotNote:"Akunmu tersimpan di cloud, jadi kamu bisa login dari perangkat lain. Jangan pakai password asli.",haveAcc:"Sudah punya akun? Masuk",noAcc:"Belum punya akun? Buat akun",start:"Mulai",next:"Lanjut",back:"Kembali",skip:"Lewati tutorial",finish:"Selesai",home:"Home",quests:"Quests",classes:"Classes",friends:"Teman",profile:"Profil",overall:"Rank keseluruhan",streak:"Streak",days:"hari",recommended:"Direkomendasikan untuk class kamu",forClass:"Quest untuk class kamu",cross:"Berpikir seperti class lain",crossDesc:"Coba quest dari class lain. Berlatih di luar bakat memang lebih lambat, tapi membangun jangkauan.",allQuests:"Semua quest",aboveRank:"Di atas rank kamu",startQuest:"Mulai",cancel:"Batal",active:"Quest sedang berjalan",endsIn:"Berakhir dalam",early:"Selesaikan lebih awal",alreadyDone:"Saya sudah menyelesaikan ini",warn1t:"Kamu yakin sudah selesai?",warn1:"Ini memberi XP sebelum timer habis. Lanjutkan hanya kalau kamu benar-benar sudah menyelesaikan aktivitasnya.",warn2t:"Kamu benar-benar yakin?",warn2:"Tidak bisa dibatalkan. XP akan diberikan sekarang.",yesSure:"Ya, saya sudah selesai",keepGoing:"Lanjutkan dulu",questDone:"Quest selesai!",xpEarned:"XP didapat",classPage:"Semua class",setClass:"Jadikan class saya",changeWarnT:"Ganti class?",changeWarn:"Kuis mencocokkan class ini dengan bakat alami kamu. Pindah class berarti berlatih melawan bakat sendiri dan progres lebih lambat.",keepClass:"Pertahankan class saya",changeAnyway:"Tetap ganti",returnT:"Kembali ke jalan yang sebenarnya",returnMsg:"Selamat kembali. Ini class yang ditemukan kuis untukmu — jalan alamimu. Terus jalani.",rankLadder:"Tangga rank",yourRank:"Rank kamu",xpToNext:"XP ke rank berikutnya",exLocked:"EX terkunci",exNote:"EX hanya untuk yang benar-benar hebat — level GOAT. Butuh ujian dulu.",locked:"Terkunci",addFriend:"Tambah teman",addByEmail:"Tambah lewat email (harus sudah punya akun ZeRank)",sendReq:"Kirim permintaan",incoming:"Permintaan masuk",outgoing:"Permintaan keluar",accept:"Terima",decline:"Tolak",chat:"Chat",remove:"Hapus teman",removeT:"Hapus teman ini?",removeMsg:"Menghapus teman juga menghapus chat dengan mereka.",typeMsg:"Ketik pesan…",send:"Kirim",friendStreak:"Streak teman",yourTurn:"Giliranmu hari ini — jaga apinya!",theirTurn:"Giliran mereka hari ini — beri semangat!",bothDone:"Kalian berdua sudah berlatih hari ini!",tutorial:"Tutorial",replayTut:"Ulangi tutorial",account:"Akun",session:"Sesi",remembered:"Diingat di perangkat ini",notRemembered:"Tidak diingat (sesi 24 jam)",language:"Bahasa",flameGallery:"Evolusi api",flameNow:"Apimu",onboardClass:"Kuis class",onboardPlace:"Kuis penempatan",onboardDone:"Hasilmu",daily:"Quest harian",dailyDesc:"Berganti setiap hari. Quest, XP, dan timernya sama seperti biasa.",photo:"Foto profil",changePhoto:"Ganti foto",removePhoto:"Hapus foto",photoNote:"Fotomu tersimpan bersama akunmu, jadi tampil juga di perangkat lain.",decayNote:"XP berkurang karena tidak aktif.",tutorialDone:"Tutorial selesai.",noFriends:"Belum ada teman. Tambah lewat email untuk mulai streak bersama.",leaderboard:"Papan peringkat",you:"Kamu",noFriendsLb:"Belum ada teman di papan peringkat. Tambah teman untuk bersaing memperebutkan posisi teratas.",bio:"Bio",bioPlaceholder:"Ceritakan sedikit tentang dirimu…",noBio:"Belum ada bio — tulis sedikit tentang dirimu.",bioHint:"Maksimal 200 karakter.",totalXp:"Total XP",settings:"Pengaturan",rankStats:"Rank & stat",statMax:"MAX — lulus ujian stat ini (Ascend) untuk mendapat XP lagi."}};
let lang=localStorage.getItem("zerank_lang")||"en";
const t=k=>(T[lang]&&T[lang][k])||T.en[k]||k;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "h"+h.toString(36)+"_"+s.length}
function makeSalt(){let s="";const cs="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";try{if(typeof crypto!=="undefined"&&crypto.getRandomValues){const b=new Uint8Array(16);crypto.getRandomValues(b);for(let i=0;i<16;i++)s+=cs[b[i]%62];return s}}catch(e){}for(let i=0;i<16;i++)s+=cs[Math.floor(Math.random()*62)];return s}
// Prototype-grade hardening of the offline password hash: a per-account
// random salt plus 1000 rounds of stretching. Still djb2 underneath —
// NOT real password security (Supabase Auth is the real auth); it only
// stops identical passwords sharing one hash and slows trivial brute
// force. Old unsalted hashes keep verifying and are upgraded to the
// salted form on the next successful login.
function hashStretch(s){let h=s;for(let i=0;i<1000;i++)h=hash(h);return h}
function setPass(u,email,pass){if(!u.salt)u.salt=makeSalt();u.pass=hashStretch(u.salt+"|"+email+"|"+pass)}
function verifyPass(u,email,pass){if(!u||!u.pass)return false;if(u.salt)return u.pass===hashStretch(u.salt+"|"+email+"|"+pass);return u.pass===hash(email+"|"+pass)}
function upgradePass(u,email,pass){if(!u.salt)setPass(u,email,pass)}
function todayStr(d){d=d||new Date();return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0")}
// NOTE: "today" is the UTC calendar day, so two friends in different time
// zones share the same day boundary for streaks, decay and daily quests.
// For Asia/Jakarta the day flips at 07:00 WIB.
function daysBetween(a,b){return Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/86400000)}
// --- validation helpers (round-3 fixes) ---
// A "day" is a real YYYY-MM-DD calendar date. Anything else (garbage
// strings, impossible dates) is rejected, and a future date is rejected
// too: a client-writable date field must never freeze decay or a streak.
// NOTE: future dates are REJECTED (treated as absent), not clamped to
// today — clamping a future lastActive to today would read as "trained
// today" and freeze the streak, and clamping a future lastDecay to today
// would dodge the decay the training gap already earned (audit C4).
function validDayStr(s){if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+"T00:00:00Z");if(isNaN(d.getTime()))return false;return d.getUTCFullYear()===+s.slice(0,4)&&d.getUTCMonth()+1===+s.slice(5,7)&&d.getUTCDate()===+s.slice(8,10)}
// Usable day string, or the fallback when the input is invalid or in the
// future. Used for cloud dates merged in rowToLocal.
function cleanDayStr(s,fallback){if(!validDayStr(s))return fallback;return s>todayStr()?fallback:s}
function numStat(v){const n=Number(v);return isNaN(n)?0:n}
// Normalise a user object: broken fields get safe defaults instead of
// crashing render(). Runs on load and on every currentUser(), so a corrupt
// shape can never brick the app — the user can always reach Profile /
// logout. Future/invalid dates are dropped (see validDayStr note above).
function normalizeUser(u){if(!u||typeof u!=="object"||Array.isArray(u))return null;
 if(!Array.isArray(u.friends))u.friends=[];
 if(!u.chats||typeof u.chats!=="object"||Array.isArray(u.chats))u.chats={};
 if(!u.stats||typeof u.stats!=="object"||Array.isArray(u.stats))u.stats={};STATS.forEach(function(s){u.stats[s]=numStat(u.stats[s])});
 if(!u.completed||typeof u.completed!=="object"||Array.isArray(u.completed))u.completed={};
 if(typeof u.streak!=="number"||isNaN(u.streak))u.streak=0;
 if(!u.exams||typeof u.exams!=="object"||Array.isArray(u.exams))u.exams={};
 if(typeof u.lastProfileEdit!=="number"||isNaN(u.lastProfileEdit))u.lastProfileEdit=null;
 if(typeof u.name!=="string")u.name=(typeof u.email==="string"&&u.email)||"";
 if(typeof u.bio!=="string")u.bio="";else u.bio=cleanBio(u.bio);
 ["lastActive","lastSeen","lastDecay"].forEach(function(k){if(u[k]!=null)u[k]=cleanDayStr(u[k],null)});
 return u}
// Completed history is bounded: keep only the last 30 days (today-29 ..
// today). Without this the record grows forever and is upserted whole on
// every sync. Runs inside saveDB, so every persist prunes.
function pruneCompleted(u){if(!u||typeof u!=="object"||!u.completed||typeof u.completed!=="object")return;const cutoff=addDays(todayStr(),-29);Object.keys(u.completed).forEach(function(d){if(d<cutoff)delete u.completed[d]})}
// Storage-failure state (C1): a full localStorage must never break a flow.
// saveDB degrades to in-memory + cloud, flags the failure, retries once
// after 5s, and surfaces a toast at the next safe moment (empty modal).
var storageFailed=false,pendingStorageToast=false,storageRetryTimer=null;
function maybeShowStorageToast(){if(!pendingStorageToast)return;try{if($("#modalRoot")&&$("#modalRoot").innerHTML)return}catch(e){return}pendingStorageToast=false;toast(lang==="id"?"Penyimpanan perangkat penuh — progres tersimpan di memori, coba tutup aplikasi lain lalu simpan lagi.":"Device storage is full — progress is kept in memory. Try closing other apps and saving again.")}
const DBKEY="zerank_standalone_v1";
function loadDB(){let data;try{data=JSON.parse(localStorage.getItem(DBKEY))||{users:{},session:null}}catch(e){data={users:{},session:null}}if(!data||typeof data!=="object"||Array.isArray(data))data={users:{},session:null};if(!data.users||typeof data.users!=="object"||Array.isArray(data.users))data.users={};Object.keys(data.users).forEach(function(em){const nu=normalizeUser(data.users[em]);if(nu)data.users[em]=nu;else delete data.users[em]});if(!data.session||typeof data.session!=="object"||typeof data.session.email!=="string")data.session=null;return data}
function saveDB(){try{Object.keys(db.users||{}).forEach(function(em){pruneCompleted(db.users[em])});localStorage.setItem(DBKEY,JSON.stringify(db));if(storageFailed){storageFailed=false;pendingStorageToast=false}}catch(e){storageFailed=true;pendingStorageToast=true;if(!storageRetryTimer)storageRetryTimer=setTimeout(function(){storageRetryTimer=null;try{localStorage.setItem(DBKEY,JSON.stringify(db));storageFailed=false;pendingStorageToast=false}catch(e2){/* still full: stays flagged, the next saveDB retries */}},5000)}scheduleCloudSync()}
// Persist a logout even when storage is full (bug fix 3 Dec 2026): the
// normal setItem throws QuotaExceededError when localStorage is full, and
// the empty catch left the old session on disk — after a reload the user
// looked still logged in. Removing the stored DB makes the logout survive
// a reload; the cloud already received a flush above, so the local cache
// is expendable.
function persistLogout(){try{localStorage.setItem(DBKEY,JSON.stringify(db));return}catch(e){}try{localStorage.removeItem(DBKEY)}catch(e2){}}
let db=loadDB();
// --- Supabase (cloud) ---
// Hybrid: localStorage stays the fast offline cache; Supabase profiles are the
// cross-device source of truth. All cloud calls are fire-and-forget and never
// throw: if Supabase is unreachable the app keeps working locally.
const SUPABASE_URL="https://xgoooujzgpqkyphsrjbr.supabase.co";
const SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhnb29vdWp6Z3Bxa3lwaHNyamJyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5NjA1NTMsImV4cCI6MjExMTUzNjU1M30.gqam-85qm0_o2eKjjNnafYc29NftJbF3xQplXo4da2I";
var sb=null;
try{const _sup=(typeof window!=="undefined"&&window.supabase)?window.supabase:null;if(_sup&&_sup.createClient)sb=_sup.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true}});}catch(e){sb=null}
var cloudProfiles={};
var cloudSyncTimer=null;
// In-flight chat inserts, keyed by the message's local id. Lives only in
// memory (never serialised): it stops cloudSendChat and retryPendingChats
// from inserting the same message twice while one insert is still awaiting.
var sendingChatIds={};
// Paged select: PostgREST caps one response at 1000 rows, so large tables
// must be read page by page. Returns null on any error (callers keep their
// old fail-closed behaviour instead of acting on a partial table).
async function sbSelectAll(build){const all=[];let from=0;for(;;){let res;try{res=await build().range(from,from+999)}catch(e){noteCloudAuthError(e);return null}if(!res||res.error||!res.data)return null;for(let i=0;i<res.data.length;i++)all.push(res.data[i]);if(res.data.length<1000)break;from+=1000}return all}
function sbOk(){return !!sb&&!!sb.auth&&!!sb.from}
function sbSignOut(){if(!sbOk())return;try{const p=sb.auth.signOut();if(p&&p.catch)p.catch(function(){});}catch(e){}}
function isNetworkError(e){const m=String((e&&(e.message||e))||"");return /fetch|network|Failed to fetch|Load failed|timeout|NetworkError/i.test(m)}
// Strict avatar check: only a real base64 data URI of a raster image.
// The old prefix-only check let a quote break out of <img src="...">.
function safeAvatar(a){return (typeof a==="string"&&/^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(a))?a:null}
// Bio: free text, max 200 characters. Anything non-string (or from an old
// row without the column) becomes "".
function cleanBio(v){return (typeof v==="string"?v.trim():"").slice(0,200)}
function profileToRow(u){return{id:u.supabaseId||null,email:u.email,name:u.name,lang:u.lang||lang,class_id:u.classId||null,origin_class:u.originClass||null,stats:u.stats,streak:u.streak||0,last_active:u.lastActive||null,last_seen:u.lastSeen||null,last_decay:u.lastDecay||null,tutorial_done:!!u.tutorialDone,completed:u.completed||{},avatar:u.avatar||null,bio:u.bio||"",last_profile_edit:u.lastProfileEdit||null}}
function rowToLocal(row,local){const base=local?Object.assign({},local):newUser(row.email,"",row.name||row.email);const sumStats=function(s){let t=0;if(s)STATS.forEach(function(k){t+=numStat(s[k])});return t};const cloudTotal=sumStats(row.stats),localTotal=sumStats(base.stats);
 // Merge per-stat (best of each side) instead of all-or-nothing by total.
 const mergedStats={};STATS.forEach(function(k){mergedStats[k]=Math.max(numStat(row.stats&&row.stats[k]),numStat(base.stats&&base.stats[k]))});
 // Profile fields (name/class/avatar/bio): the most recently EDITED copy
 // wins. Edits do not change XP, so the old XP-total tie-break let the
 // device that synced second overwrite the other's edit, then re-upload
 // the stale value — the two devices ping-ponged the profile forever
 // (bug fix 3 Dec 2026). lastProfileEdit (ms epoch, set by every profile
 // edit) decides; the XP totals only break the tie when neither side has
 // an edit timestamp (legacy rows written before this field existed).
 const rowEdit=(row.last_profile_edit!=null&&!isNaN(Number(row.last_profile_edit)))?Number(row.last_profile_edit):null;
 const localEdit=(typeof base.lastProfileEdit==="number"&&!isNaN(base.lastProfileEdit))?base.lastProfileEdit:null;
 const keepLocal=(localEdit!=null&&(rowEdit==null||localEdit>=rowEdit))||(localEdit==null&&rowEdit==null&&localTotal>=cloudTotal);
 const cloudAv=safeAvatar(row.avatar),localAv=safeAvatar(base.avatar);
 // Timestamps: the newer value wins. (Cloud-first here would resurrect a
 // stale lastSeen and make applyDecay run twice for the same absence.)
 // Cloud dates are validated first: an invalid or future date is dropped
 // instead of winning the "newer" comparison (audit C4).
 const rowLastActive=cleanDayStr(row.last_active,null),rowLastSeen=cleanDayStr(row.last_seen,null),rowLastDecay=cleanDayStr(row.last_decay,null);
 const newerDate=function(a,b){if(!a)return b||null;if(!b)return a;return daysBetween(a,b)>=0?b:a};
 const mergedCompleted=Object.assign({},base.completed||{});if(row.completed)Object.keys(row.completed).forEach(function(d){const arr=(mergedCompleted[d]||[]).concat(row.completed[d]||[]);mergedCompleted[d]=Array.from(new Set(arr))});const u=Object.assign(base,{supabaseId:row.id,email:row.email,name:(keepLocal&&base.name?base.name:(row.name||base.name)),lang:(keepLocal?(base.lang||row.lang||"en"):(row.lang||base.lang||"en")),classId:(keepLocal&&base.classId!=null?base.classId:(row.class_id==null?base.classId:row.class_id)),originClass:(keepLocal&&base.originClass!=null?base.originClass:(row.origin_class==null?base.originClass:row.origin_class)),stats:mergedStats,streak:Math.max(row.streak||0,base.streak||0),lastActive:newerDate(rowLastActive,base.lastActive),lastSeen:newerDate(rowLastSeen,base.lastSeen),lastDecay:newerDate(rowLastDecay,base.lastDecay),tutorialDone:!!row.tutorial_done||!!base.tutorialDone,lastProfileEdit:((localEdit!=null||rowEdit!=null)?Math.max(localEdit||0,rowEdit||0):null),completed:mergedCompleted,avatar:(keepLocal&&localAv?localAv:(cloudAv!=null?cloudAv:localAv)),bio:(keepLocal?(base.bio!=null?cleanBio(base.bio):(row.bio!=null?cleanBio(row.bio):"")):(row.bio!=null?cleanBio(row.bio):(base.bio!=null?cleanBio(base.bio):"")))});if(!u.friends)u.friends=[];if(!u.chats)u.chats={};return u}
async function cloudUpsertProfile(u){if(!sbOk()||!u.supabaseId)return false;try{const row=profileToRow(u);if(!row.id)return false;let res=await sb.from("profiles").upsert(row,{onConflict:"id"});
 // The bio / last_profile_edit columns may not exist yet (SQL migrations
 // not run): a failed upsert is retried once without them so profile
 // sync never breaks.
 if(res&&res.error){delete row.bio;delete row.last_profile_edit;res=await sb.from("profiles").upsert(row,{onConflict:"id"});if(res&&res.error){noteCloudAuthError(res.error);return false;}}return true;}catch(e){noteCloudAuthError(e);return false}}
// Session-expiry notice (C14): a JWT error must not die silently in the
// sync chain. Shown once per login, and only when no modal is open, so it
// never clobbers what the user is reading. Returns true if it was a
// session error (whether or not the toast was shown).
var sessionExpiredNotified=false;
function noteCloudAuthError(e){const m=String((e&&(e.message||e))||"");if(!/jwt expired|token.*expired|expired.*token|invalid token/i.test(m))return false;if(sessionExpiredNotified)return true;sessionExpiredNotified=true;try{if(currentUser()&&!$("#modalRoot").innerHTML)toast(lang==="id"?"Sesi kamu sudah berakhir. Silakan login lagi.":"Your session has expired. Please log in again.")}catch(err){}return true}
// Load the cloud profile row. Returns the row, or null ONLY when the
// SELECT succeeded and there is genuinely no row yet (new account).
// A SELECT error (timeout, 500, RLS hiccup) THROWS instead of returning
// null: treating an error like "new account" made finishCloudLogin
// create an empty user and upsert it over the real cloud progress
// (medium bug x2, 16 Dec 2026). Callers must not create/upsert a
// profile when this throws.
async function cloudLoadProfile(authUser){if(!sbOk()||!authUser)return null;try{let res=await sb.from("profiles").select("*").eq("id",authUser.id).maybeSingle();if(res&&res.data)return res.data;if(res&&res.error)throw res.error;res=await sb.from("profiles").select("*").eq("email",authUser.email).maybeSingle();if(res&&res.data)return res.data;if(res&&res.error)throw res.error;return null;}catch(e){noteCloudAuthError(e);throw e}}
async function cloudLoadProfiles(){if(!sbOk())return [];try{let rows=await sbSelectAll(function(){return sb.from("profiles").select("id,email,name,class_id,origin_class,stats,streak,completed,avatar,bio,last_profile_edit")});
 // Fall back to the old column list if the bio column does not exist yet.
 if(!rows)rows=await sbSelectAll(function(){return sb.from("profiles").select("id,email,name,class_id,origin_class,stats,streak,completed,avatar")});if(!rows)return [];
 // MERGE, do not reset: profiles resolved through the RPC fallback
 // (lookup_profile_by_id, C6) are not in the SELECT result under a
 // restricted policy, and a later cloudLoadProfiles — e.g. the one at
 // the top of retryPendingChats — must not wipe them, or the friend's
 // name / leaderboard row / profile modal breaks right after loading.
 // Fresh rows always win over cached ones, so a friend's new name or
 // stats still propagate; only unreadable-by-SELECT entries are kept.
 rows.forEach(function(p){cloudProfiles[p.email]=p});return rows;}catch(e){noteCloudAuthError(e);return []}}
// Friend profile lookup (bug fix 3 Dec 2026): the cloud copy is the
// cross-device source of truth, so it must win over a stale local copy —
// db.users only changes when that account is used on THIS device, and the
// old code returned the local copy unconditionally, so a name/class/stat
// change made on another device never showed up. Profile fields follow
// the newer lastProfileEdit (same rule as rowToLocal); stats take the
// per-stat max and completed is the union, so training recorded on either
// device is never lost. friends/chats come from the LOCAL record (live
// arrays, not copies) so the mirror friend-streak update in
// markCompleted/reconcileFriendStreaks can reach cloud-synced friends:
// with empty arrays the ofr lookup there never matched. When there is no
// local record the arrays stay empty and cloudSyncFriends still
// propagates the streak via the cloud.
function otherUser(email){const lu=db.users[email]||null;const cp=cloudProfiles[email]||null;if(lu)lu.bio=cleanBio(lu.bio);if(!cp)return lu||null;
 const cpEdit=(cp.last_profile_edit!=null&&!isNaN(Number(cp.last_profile_edit)))?Number(cp.last_profile_edit):null;
 const luEdit=(lu&&typeof lu.lastProfileEdit==="number"&&!isNaN(lu.lastProfileEdit))?lu.lastProfileEdit:null;
 const cloudWins=(cpEdit!=null&&(luEdit==null||cpEdit>=luEdit))||(cpEdit==null&&luEdit==null);
 const pick=function(c,l){return cloudWins?(c!=null?c:l):(l!=null?l:c)};
 const stats={};STATS.forEach(function(s){stats[s]=Math.max(numStat(cp.stats&&cp.stats[s]),numStat(lu&&lu.stats&&lu.stats[s]))});
 const completed=Object.assign({},lu&&lu.completed||{});
 if(cp.completed)Object.keys(cp.completed).forEach(function(d){const arr=(completed[d]||[]).concat(cp.completed[d]||[]);completed[d]=Array.from(new Set(arr))});
 return{email:email,name:pick(cp.name,lu&&lu.name)||email,classId:pick(cp.class_id,lu&&lu.classId),originClass:pick(cp.origin_class,lu&&lu.originClass),stats:stats,streak:Math.max(numStat(cp.streak),lu?numStat(lu.streak):0),completed:completed,avatar:pick(safeAvatar(cp.avatar),lu?safeAvatar(lu.avatar):null),bio:cleanBio(pick(cp.bio,lu&&lu.bio)),friends:(lu&&lu.friends)||[],chats:(lu&&lu.chats)||{}}}
// Resolve a friend_id to a profile row via RPC (C6). Used when a friends
// row exists but the profile is not readable through SELECT — e.g. under a
// stricter policy than the deployed one, or before the policy's friends
// rows are visible. The RPC is SECURITY DEFINER but guarded by the same
// friends-row connection as the SELECT policy, so it exposes nothing the
// policy does not already expose. Returns null when the RPC is missing or
// the id is not connected to the caller; callers must fall back gracefully.
async function lookupProfileById(id){if(!sbOk()||!id||typeof sb.rpc!=="function")return null;try{const res=await sb.rpc("lookup_profile_by_id",{p_id:id});if(res&&res.error)return null;const rows=res&&res.data;const row=Array.isArray(rows)?rows[0]:rows;return row||null}catch(e){return null}}
function reconcileFriendStreaks(){const u=currentUser();if(!u)return false;const day=todayStr();let changed=false;u.friends.forEach(function(fr){if(fr.status!=="accepted")return;
 // Stale streaks reset here: if the last shared day is not today or
 // yesterday, the stored streak is dead — zero it so it stops being
 // displayed and re-uploaded to the cloud (bug fix 3 Dec 2026).
 if(fr.lastBothDate&&daysBetween(fr.lastBothDate,day)>1&&fr.friendStreak){fr.friendStreak=0;changed=true}
 const other=otherUser(fr.email);if(!other)return;const otherDone=(other.completed[day]||[]).length>0;const myDone=(u.completed[day]||[]).length>0;if(myDone&&otherDone&&bumpFriendStreak(fr,day)){const ofr=other.friends&&other.friends.find(function(x){return x.email===u.email});if(ofr){ofr.friendStreak=fr.friendStreak;ofr.lastBothDate=day}changed=true}});if(changed)saveDB();return changed}
function scheduleCloudSync(){if(!sbOk())return;if(cloudSyncTimer)return;cloudSyncTimer=setTimeout(function(){cloudSyncTimer=null;const u=currentUser();if(!u||!u.supabaseId)return;cloudUpsertProfile(u).then(function(){return cloudSyncFriends(u)}).catch(function(){});},800)}
async function cloudSyncFriends(u){if(!sbOk()||!u.supabaseId)return;try{await cloudLoadProfiles();
 // Read the cloud friends rows FIRST: upserting from a stale local copy
 // would clobber a newer cloud streak (e.g. the friend's device bumped
 // it while this device was offline). Newer lastBothDate wins; on the
 // same date the higher streak wins. If the read fails we fall back to
 // the old behaviour (status changes still need to go up).
 let cloudRows=null;try{cloudRows=await sbSelectAll(function(){return sb.from("friends").select("user_id,friend_id,status,friend_streak,last_both_date").eq("user_id",u.supabaseId)})}catch(e){cloudRows=null}
 const byFriend={};if(cloudRows)cloudRows.forEach(function(r){byFriend[r.friend_id]=r});
 let localChanged=false;const removedLocal=[];
 for(const f of u.friends){const otherId=f.friendId||(cloudProfiles[f.email]&&cloudProfiles[f.email].id)||(db.users[f.email]&&db.users[f.email].supabaseId);if(!otherId)continue;if(!f.friendId){f.friendId=otherId;localChanged=true}
  const cr=byFriend[otherId];
  // C2: when the cloud read succeeded and this entry has no cloud row,
  // it was deleted by the other side — drop the local copy instead of
  // resurrecting the row. Entries created locally just now (pendingSync,
  // set by addFriend) are the exception: they have never been upserted.
  if(cloudRows&&!cr&&!f.pendingSync){removedLocal.push(f.email);continue}
  if(cr){const cd=cr.last_both_date||null,ld=f.lastBothDate||null;const cloudNewer=cd&&(!ld||daysBetween(ld,cd)>0);const localNewer=ld&&(!cd||daysBetween(cd,ld)>0);
   // Effective streaks (bug fix 3 Dec 2026): a streak whose last shared
   // day is older than yesterday is dead (0) on either side — a stale
   // cloud 5 must not resurrect a local 0, and vice versa.
   const effCloud=(cd&&daysBetween(cd,todayStr())>1)?0:(cr.friend_streak||0);
   const effLocal=(ld&&daysBetween(ld,todayStr())>1)?0:(f.friendStreak||0);
   if(effLocal!==f.friendStreak){f.friendStreak=effLocal;localChanged=true}
   if(cloudNewer){if(f.friendStreak!==effCloud||f.lastBothDate!==cd){f.friendStreak=effCloud;f.lastBothDate=cd;localChanged=true}}
   else if(!localNewer&&effCloud>f.friendStreak){f.friendStreak=effCloud;f.lastBothDate=cd;localChanged=true}
   // An acceptance made by the other side wins over our stale pending
   // state (their accept already upserted the mirror row as accepted).
   if(cr.status==="accepted"&&f.status!=="accepted"){f.status="accepted";localChanged=true}}
  const mirror=f.status==="pending_out"?"pending_in":f.status==="pending_in"?"pending_out":f.status;await sb.from("friends").upsert({user_id:u.supabaseId,friend_id:otherId,status:f.status,friend_streak:f.friendStreak||0,last_both_date:f.lastBothDate||null},{onConflict:"user_id,friend_id"});await sb.from("friends").upsert({user_id:otherId,friend_id:u.supabaseId,status:mirror,friend_streak:f.friendStreak||0,last_both_date:f.lastBothDate||null},{onConflict:"user_id,friend_id"});f.pendingSync=false;}
 if(removedLocal.length){u.friends=u.friends.filter(function(f){return removedLocal.indexOf(f.email)===-1});removedLocal.forEach(function(e){delete u.chats[e]});localChanged=true}
 if(localChanged)saveDB();}catch(e){noteCloudAuthError(e)}}
async function cloudDeleteFriend(myId,otherId){if(!sbOk()||!myId||!otherId)return;try{await sb.from("friends").delete().eq("user_id",myId).eq("friend_id",otherId);await sb.from("friends").delete().eq("user_id",otherId).eq("friend_id",myId);}catch(e){}}
async function retryPendingChats(u){if(!sbOk()||!u.supabaseId)return;try{await cloudLoadProfiles();for(const email of Object.keys(u.chats||{})){const otherId=cloudProfiles[email]&&cloudProfiles[email].id;if(!otherId)continue;for(const m of (u.chats[email]||[])){if(m.cloudId)continue;if(m.from!==u.email)continue;if(sendingChatIds[m.id])continue;sendingChatIds[m.id]=1;try{const cid=await cloudInsertChat(u,otherId,m);if(cid)m.cloudId=cid;}catch(e){}finally{delete sendingChatIds[m.id]}}}}catch(e){noteCloudAuthError(e)}}
async function cloudLoadFriendsAndChats(u){if(!sbOk()||!u.supabaseId)return;try{await cloudLoadProfiles();const frows=await sbSelectAll(function(){return sb.from("friends").select("*").eq("user_id",u.supabaseId)});const res=frows?{error:null,data:frows}:{error:true,data:null};if(res&&!res.error&&res.data){const cloudEmails={};const cloudFriendIds={};for(const row of res.data){cloudFriendIds[row.friend_id]=true;
 // Resolve the friend's email from the friends row itself. cloudProfiles
 // is the fast path; the other paths matter once profiles SELECT is
 // restricted (self + friends) — or when the profile row is gone but the
 // friends row still exists. The RPC is the last resort and fails soft.
 let friendEmail=Object.keys(cloudProfiles).find(function(e){return cloudProfiles[e].id===row.friend_id});
 if(!friendEmail){const localU=Object.keys(db.users).find(function(em){return db.users[em]&&db.users[em].supabaseId===row.friend_id});if(localU)friendEmail=localU}
 if(!friendEmail){const localEntry=u.friends.find(function(f){return f.friendId===row.friend_id});if(localEntry)friendEmail=localEntry.email}
 if(!friendEmail){const pr=await lookupProfileById(row.friend_id);if(pr&&pr.email){friendEmail=pr.email;if(!cloudProfiles[friendEmail])cloudProfiles[friendEmail]=pr}}
 if(!friendEmail)continue;cloudEmails[friendEmail]=true;const effCloudStreak=((row.last_both_date||null)&&daysBetween(row.last_both_date,todayStr())>1)?0:(row.friend_streak||0);const ex=u.friends.find(function(f){return f.email===friendEmail});if(ex){ex.friendId=row.friend_id;ex.status=row.status;const cloudDate=row.last_both_date||null,localDate=ex.lastBothDate||null;const cloudNewer=cloudDate&&(!localDate||daysBetween(localDate,cloudDate)>0);const localNewer=localDate&&(!cloudDate||daysBetween(cloudDate,localDate)>0);if(cloudNewer){ex.friendStreak=effCloudStreak;ex.lastBothDate=cloudDate}else if(localNewer){/* keep the newer local streak */}else if(effCloudStreak>(ex.friendStreak||0)){ex.friendStreak=effCloudStreak;ex.lastBothDate=cloudDate}else if(!ex.lastBothDate&&cloudDate){ex.lastBothDate=cloudDate}}else{u.friends.push({email:friendEmail,status:row.status,friendStreak:effCloudStreak,lastBothDate:row.last_both_date||null,friendId:row.friend_id});}}
 // Outgoing pending friends are not readable through profiles SELECT
 // anymore (accepted friends only, medium fix o1), so after a reload
 // their name would fall back to the raw email. Fill the display cache
 // from the public-columns email RPC — the same data addFriend already
 // shows before the request is sent, so nothing new is exposed.
 for(const f of u.friends){if(f.status==="pending_out"&&!cloudProfiles[f.email]){try{const res=await sb.rpc("lookup_profile_by_email",{p_email:f.email});const prow=res&&Array.isArray(res.data)?res.data[0]:res&&res.data;if(prow)cloudProfiles[f.email]={id:prow.id,email:f.email,name:prow.name,class_id:prow.class_id,origin_class:prow.origin_class,stats:prow.stats,streak:prow.streak,completed:{},avatar:prow.avatar,bio:""}}catch(e){}}}
 // Prune stale local entries the other side removed — only when the cloud
 // load genuinely succeeded (own profile present), so a failed load can
 // never wipe the local friend list. Fresh requests (<10 min) are spared:
 // they may not have reached the cloud yet. And an entry is only pruned
 // when its removal is PROVEN: the entry must map to a profile id
 // (stored friendId, or its email in the profile list / local accounts)
 // and that id must be absent from the cloud friends rows. An entry that
 // cannot be mapped at all is kept — it may well be the friend behind one
 // of the unresolvable cloud rows, and pruning it would orphan the cloud
 // row and wipe local chat history for a friend that still exists
 // (audit C6). Entries created by this app version always carry friendId,
 // so the proof works; older entries get friendId backfilled on the next
 // load where their profile resolves.
 if(cloudProfiles[u.email]){const now=Date.now();const removed=[];u.friends=u.friends.filter(function(f){if(cloudEmails[f.email])return true;let fid=f.friendId||null;if(!fid){const cp=cloudProfiles[f.email];if(cp)fid=cp.id;else if(db.users[f.email]&&db.users[f.email].supabaseId)fid=db.users[f.email].supabaseId}if(fid){if(cloudFriendIds[fid])return true;removed.push(f.email);return false}if(f.createdAt&&now-f.createdAt<600000)return true;return true});removed.forEach(function(e){delete u.chats[e]});}}
const crows=await sbSelectAll(function(){return sb.from("chats").select("*").or("sender_id.eq."+u.supabaseId+",receiver_id.eq."+u.supabaseId).order("created_at",{ascending:true})});const cres=crows?{error:null,data:crows}:{error:true,data:null};if(cres&&!cres.error&&cres.data){for(const row of cres.data){const otherId=row.sender_id===u.supabaseId?row.receiver_id:row.sender_id;let otherEmail=Object.keys(cloudProfiles).find(function(e){return cloudProfiles[e].id===otherId});if(!otherEmail){const fe=u.friends.find(function(f){return f.friendId===otherId});if(fe)otherEmail=fe.email}if(!otherEmail)continue;if(!u.chats[otherEmail])u.chats[otherEmail]=[];const rts=new Date(row.created_at).getTime();const exists=u.chats[otherEmail].some(function(m){return m.cloudId===row.id});if(exists)continue;const fromEmail=row.sender_id===u.supabaseId?u.email:otherEmail;
// Heal a duplicate from before the in-flight guard: if this cloud row is
// the insert of a local message that is still pending (same sender, same
// text, sent within 2 minutes), attach its id instead of rendering twice.
const pending=u.chats[otherEmail].find(function(m){return !m.cloudId&&m.from===fromEmail&&(m.id===row.client_id||(m.text===row.text&&Math.abs(m.ts-rts)<120000))});if(pending){pending.cloudId=row.id;continue;}
u.chats[otherEmail].push({id:"c"+row.id,cloudId:row.id,from:fromEmail,text:row.text,ts:rts,read:row.sender_id===u.supabaseId?true:!!row.read});u.chats[otherEmail].sort(function(a,b){return a.ts-b.ts});}}
await retryPendingChats(u);
reconcileFriendStreaks();
saveDB();}catch(e){noteCloudAuthError(e)}}
// Insert one chat message with its idempotency key (bug fix 3 Dec 2026).
// The local message id (msg.id, unique per message) is stored as
// client_id: if two tabs — or a retry — insert the same pending message,
// the second insert conflicts on the unique index and we attach the
// existing row instead of creating a duplicate. Before the migration
// runs the column does not exist, so a failed insert is retried once
// without client_id (same pattern as the bio fallback). Returns the
// cloud row id, or null.
async function cloudInsertChat(u,otherId,msg){
 let res=null;
 try{res=await sb.from("chats").insert({sender_id:u.supabaseId,receiver_id:otherId,text:msg.text,read:false,client_id:msg.id}).select("id")}catch(e){noteCloudAuthError(e);return null}
 if(res&&res.error){
  if(res.error.code==="23505"){
   try{const ex=await sb.from("chats").select("id").eq("client_id",msg.id).maybeSingle();if(ex&&ex.data&&ex.data.id)return ex.data.id}catch(e2){}
   return null}
  if(/client_id|column[^"]*does not exist/i.test(String(res.error.message||""))){
   try{res=await sb.from("chats").insert({sender_id:u.supabaseId,receiver_id:otherId,text:msg.text,read:false}).select("id")}catch(e){noteCloudAuthError(e);return null}
  }else{noteCloudAuthError(res.error);return null}
 }
 const row=res&&Array.isArray(res.data)?res.data[0]:res&&res.data;
 return (row&&row.id)||null}
async function cloudSendChat(u,email,msg){if(!sbOk()||!u.supabaseId)return;if(sendingChatIds[msg.id])return;sendingChatIds[msg.id]=1;try{await cloudLoadProfiles();const otherId=cloudProfiles[email]&&cloudProfiles[email].id;if(!otherId)return;const cid=await cloudInsertChat(u,otherId,msg);if(cid){msg.cloudId=cid;saveDB();}}catch(e){noteCloudAuthError(e)}finally{delete sendingChatIds[msg.id]}}
async function cloudMarkChatRead(u,email){if(!sbOk()||!u.supabaseId)return;try{await cloudLoadProfiles();const otherId=cloudProfiles[email]&&cloudProfiles[email].id;if(!otherId)return;await sb.from("chats").update({read:true}).eq("sender_id",otherId).eq("receiver_id",u.supabaseId);}catch(e){noteCloudAuthError(e)}}
async function cloudBoot(){if(!sbOk())return;const u=currentUser();if(!u||!u.supabaseId)return;try{const row=await cloudLoadProfile({id:u.supabaseId,email:u.email});if(row){const merged=rowToLocal(row,u);merged.supabaseId=u.supabaseId;db.users[u.email]=merged;}/* m4: sync UI language from the merged cloud profile (no-op when there is no cloud row, since mu is then the local user) */const mu=db.users[u.email];if(mu&&mu.lang){lang=mu.lang;localStorage.setItem("zerank_lang",mu.lang)}await cloudLoadFriendsAndChats(db.users[u.email]||u);saveDB();render();}catch(e){noteCloudAuthError(e)}}
document.addEventListener("visibilitychange",function(){if(!document.hidden)cloudBoot()});
function currentUser(){if(!db.session)return null;const exp=new Date(db.session.expiresAt);if(isNaN(exp.getTime())||exp<new Date()){db.session=null;sbSignOut();saveDB();return null}const u=db.users[db.session.email];if(!u)return null;const nu=normalizeUser(u);if(!nu){delete db.users[db.session.email];return null}return nu}
function setLocalSession(email,rem){sessionExpiredNotified=false;const days=rem?90:1;const exp=new Date(Date.now()+days*86400000);db.session={email,expiresAt:exp.toISOString(),remember:rem}}
function newUser(email,pass,name){const stats={};STATS.forEach(s=>stats[s]=0);const u={email,pass:"",salt:null,name:name||email.split("@")[0],lang,classId:null,originClass:null,stats,streak:0,lastActive:null,lastSeen:todayStr(),lastDecay:todayStr(),tutorialDone:false,completed:{},friends:[],chats:{},activeQuest:null,avatar:null,bio:"",exams:{},lastProfileEdit:null,createdAt:todayStr()};setPass(u,email,pass);return u}
function Q(id,stat,tier,minutes,xp,en,idn,classId){return{id,stat,tier,minutes,xp,classId:classId||null,title:{en,id:idn}}}
const QUESTS=[
Q("str-push","Strength","G",5,20,"20 push-ups","20 push-up"),
Q("str-squat","Strength","F",10,35,"50 squats","50 squat"),
Q("str-plank","Strength","E",3,50,"Plank 3 minutes","Plank 3 menit"),
Q("str-heavy","Strength","D",20,70,"Strength circuit 20 min","Sirkuit kekuatan 20 mnt"),
Q("end-walk","Endurance","G",30,20,"Walk 30 minutes","Jalan 30 menit"),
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
Q("dis-nojunk","Discipline","E",720,50,"No junk food for 12 hours","Tanpa junk food 12 jam"),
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
Q("adv-dis2","Discipline","A",1440,130,"A full disciplined day: no social media, no junk food","Sehari penuh disiplin: tanpa medsos dan junk food"),
Q("adv-cha","Charisma","C",60,90,"Advanced social: lead a discussion","Sosial lanjut: pimpin diskusi"),
Q("adv-cha2","Charisma","A",90,130,"Elite social: speak in public","Sosial elite: bicara di depan umum"),
Q("adv-str-b","Strength","B",50,110,"Advanced strength 50 min","Kekuatan lanjut 50 mnt"),
Q("adv-end-b","Endurance","B",75,110,"Advanced run 75 min","Lari lanjut 75 mnt"),
Q("adv-know-b","Knowledge","B",90,110,"Advanced study 90 min","Belajar lanjut 90 mnt"),
Q("adv-foc-b","Focus","B",105,110,"Advanced deep work 105 min","Deep work lanjut 105 mnt"),
Q("adv-dis-b","Discipline","B",720,110,"12 hours fully disciplined","12 jam penuh disiplin"),
Q("adv-cha-b","Charisma","B",75,110,"Advanced social: lead a small event","Sosial lanjut: pimpin acara kecil")];

// --- quizzes ---
const CLASS_Q=[
 {q:{en:"On a free day, you most enjoy…",id:"Di hari luang, kamu paling suka…"},o:[["scholar","Reading / learning something new","Membaca / belajar hal baru"],["athlete","Moving, training or playing sport","Bergerak, latihan, atau olahraga"],["diplomat","Talking with people","Ngobrol dengan orang lain"],["creator","Making something","Membuat sesuatu"],["strategist","Planning or playing strategy games","Merencanakan atau main game strategi"],["builder","Fixing / building things","Memperbaiki atau membangun sesuatu"],["seeker","Quiet time, journaling or meditation","Waktu tenang, menulis jurnal, atau meditasi"],["founder","Starting or organising something","Memulai atau mengatur sesuatu"]]},
 {q:{en:"Your friends describe you as…",id:"Temanmu menggambarkanmu sebagai…"},o:[["scholar","Curious and knowledgeable","Penasaran dan berwawasan"],["athlete","Energetic and strong","Energik dan kuat"],["diplomat","Warm and persuasive","Hangat dan persuasif"],["creator","Imaginative","Imajinatif"],["strategist","Calm and tactical","Tenang dan taktis"],["builder","Practical and reliable","Praktis dan bisa diandalkan"],["seeker","Calm and reflective","Tenang dan reflektif"],["founder","Ambitious and bold","Ambisius dan berani"]]},
 {q:{en:"You learn best by…",id:"Kamu paling cepat belajar dengan…"},o:[["scholar","Reading and studying","Membaca dan belajar"],["athlete","Doing it physically","Mempraktikkan langsung"],["diplomat","Discussing with others","Berdiskusi dengan orang lain"],["creator","Trying and making","Mencoba dan membuat"],["strategist","Analysing patterns","Menganalisis pola"],["builder","Hands-on building","Membangun langsung dengan tangan"],["seeker","Slow reflection","Refleksi perlahan"],["founder","Real projects","Proyek nyata"]]},
 {q:{en:"Your ideal work is…",id:"Pekerjaan idealmu adalah…"},o:[["scholar","Research / teaching","Riset / mengajar"],["athlete","Sport / fitness","Olahraga / kebugaran"],["diplomat","People / negotiation","Orang / negosiasi"],["creator","Art / design / writing","Seni / desain / menulis"],["strategist","Planning / analysis","Perencanaan / analisis"],["builder","Craft / engineering","Kerajinan / teknik"],["seeker","Wellness / guidance","Kesehatan dan membimbing"],["founder","Business / startups","Bisnis / startup"]]},
 {q:{en:"Under pressure you…",id:"Di bawah tekanan kamu…"},o:[["scholar","Think and research","Berpikir dan meneliti"],["athlete","Push through physically","Terus maju secara fisik"],["diplomat","Talk it out","Membicarakannya"],["creator","Create a new way out","Menciptakan jalan keluar baru"],["strategist","Make a plan","Membuat rencana"],["builder","Fix it step by step","Memperbaiki selangkah demi selangkah"],["seeker","Breathe and centre yourself","Bernapas dan menenangkan diri"],["founder","Decide and lead","Memutuskan dan memimpin"]]},
 {q:{en:"What motivates you most?",id:"Apa yang paling memotivasimu?"},o:[["scholar","Understanding","Pemahaman"],["athlete","Strength and health","Kekuatan dan kesehatan"],["diplomat","Connection","Koneksi dengan orang lain"],["creator","Expression","Ekspresi diri"],["strategist","Winning smart","Menang dengan cerdas"],["builder","Finished work","Hasil kerja yang selesai"],["seeker","Inner peace","Kedamaian batin"],["founder","Impact and freedom","Dampak dan kebebasan"]]},
 {q:{en:"Your strength is…",id:"Kekuatanmu adalah…"},o:[["scholar","Knowledge","Pengetahuan"],["athlete","Endurance","Daya tahan"],["diplomat","Charisma","Karisma"],["creator","Imagination","Imajinasi"],["strategist","Focus","Fokus"],["builder","Discipline","Disiplin"],["seeker","Patience","Kesabaran"],["founder","Leadership","Kepemimpinan"]]},
 {q:{en:"Pick a motto:",id:"Pilih moto:"},o:[["scholar","Knowledge is power","Ilmu adalah kekuatan"],["athlete","Strong body, strong mind","Tubuh kuat, pikiran kuat"],["diplomat","Words build bridges","Kata-kata membangun jembatan"],["creator","Make it real","Wujudkan jadi nyata"],["strategist","Think before you move","Berpikir sebelum bertindak"],["builder","Build it to last","Bangun agar bertahan lama"],["seeker","Stillness is strength","Ketenangan adalah kekuatan"],["founder","Start before you are ready","Mulai sebelum kamu siap"]]}];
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
let tab="home", chatWith=null, quizState=null, quizStateEmail=null;
function totalXP(u){return STATS.reduce((a,s)=>a+(Number(u.stats&&u.stats[s])||0),0)}
function applyDecay(u){const today=todayStr();let changed=false;
 // lastSeen still advances on every render (30 Nov fix), but it no longer
 // drives decay: a clock moved backwards just resyncs it to today.
 if(u.lastSeen!==today){u.lastSeen=today;changed=true}
 // Streak and decay are about training, not opening. lastTrainDay returns
 // null when there is no trustworthy training evidence (all dates invalid
 // or in the future): a streak with no evidence resets, it is never
 // preserved by a bogus date (audit C4).
 const train=lastTrainDay(u);
 if(u.streak!==0&&(!train||daysBetween(train,today)>1)){u.streak=0;changed=true}
 // Decay anchor: a usable lastDecay (valid, not in the future) wins; a
 // bogus one is discarded and decay restarts at the end of the grace
 // window, so it can never disable decay. With no training evidence at
 // all there is no grace window to honour, so an unusable lastDecay means
 // no decay (legacy user with no record) instead of a made-up anchor.
 const graceEnd=train?addDays(train,2):null;
 let start=(u.lastDecay&&validDayStr(u.lastDecay)&&u.lastDecay<=today)?u.lastDecay:(train?graceEnd:today);
 if(graceEnd&&daysBetween(start,graceEnd)>0)start=graceEnd; // never decay inside the grace window
 if(daysBetween(today,start)>0)start=today; // clock moved backwards: never decay on a negative gap
 const dd=daysBetween(start,today);
 if(dd>0){const f=Math.pow(0.97,dd);STATS.forEach(function(s){const v=numStat(u.stats[s]);u.stats[s]=Math.max(0,Math.floor(v*f))});u.lastDecay=today;changed=true}
 // Only persist when something actually changed — a no-op render must not
 // rewrite localStorage and schedule a cloud sync.
 if(changed)saveDB();
 return dd>0}
function completedToday(u){return (u.completed[todayStr()]||[])}
// Shared-day accounting for a friend streak. Returns true if the streak
// changed. Consecutive shared days +1; a gap resets to 1; same day: no-op.
function bumpFriendStreak(fr,day){if(fr.lastBothDate===day)return false;const gap=fr.lastBothDate?daysBetween(fr.lastBothDate,day):null;if(gap===1||gap===null){fr.friendStreak=(fr.friendStreak||0)+1}else{fr.friendStreak=1}fr.lastBothDate=day;return true}
// Effective friend streak (bug fix 3 Dec 2026): a shared streak only
// survives while the last shared day is today or yesterday — exactly like
// the personal streak, which applyDecay resets after a gap. The old code
// never reset the stored number, so a streak from 10 days ago kept
// displaying forever. lastBothDate is kept: the next shared day still
// computes the gap from it (gap > 1 restarts the streak at 1).
function friendStreakNow(fr){if(!fr)return 0;if(!fr.lastBothDate)return fr.friendStreak||0;return daysBetween(fr.lastBothDate,todayStr())>1?0:fr.friendStreak||0}
function markCompleted(u,questId){const day=todayStr();if(!u.completed[day])u.completed[day]=[];if(!u.completed[day].includes(questId))u.completed[day].push(questId);
 if(u.lastActive===day){} else if(u.lastActive&&daysBetween(u.lastActive,day)===1){u.streak+=1}else if(u.lastActive&&daysBetween(u.lastActive,day)<0){/* clock moved back: keep streak */}else{u.streak=1}
 u.lastActive=day; u.lastSeen=day;
 u.friends.forEach(fr=>{if(fr.status!=="accepted")return;const other=otherUser(fr.email);if(!other)return;const otherDone=(other.completed[day]||[]).length>0;if(otherDone&&bumpFriendStreak(fr,day)){const ofr=other.friends&&other.friends.find(x=>x.email===u.email);if(ofr){ofr.friendStreak=fr.friendStreak;ofr.lastBothDate=day}}});
 saveDB()}
// Which modal is open, if any. finishQuest must only close the quest
// early-finish warning — never a tutorial / ladder / flames / friend
// profile the user is reading (audit C7). "other" is the default for
// every modal that is not a quest warning; a modalRoot filled by any
// other means has modalKind null, which is also treated as "not a quest
// modal" and left alone.
var modalKind=null;
function modal(html,kind){modalKind=kind||"other";$("#modalRoot").innerHTML='<div class="modal" onclick="if(event.target===this)closeModal()"><div class="modal-box">'+html+"</div></div>"}
function closeModal(){modalKind=null;$("#modalRoot").innerHTML=""}
function toast(msg){modal('<h3>'+esc(msg)+'</h3><div class="btnrow"><button class="btn" onclick="closeModal()">OK</button></div>',"toast")}
function confirm2(title,body,okLabel,onOk){window._onOk=onOk;modal('<h3>'+esc(title)+'</h3><p class="muted">'+esc(body)+'</p><div class="btnrow"><button class="btn" onclick="window._onOk()">'+esc(okLabel)+'</button><button class="btn secondary" onclick="closeModal()">'+esc(t("keepGoing"))+'</button></div>',"quest-early")}
function render(){const u=currentUser();captureInputs();$("#logoutBtn").classList.toggle("hidden",!u);document.querySelectorAll("#langEn,#langId").forEach(b=>b.classList.remove("active"));const lb=lang==="id"?$("#langId"):$("#langEn");if(lb)lb.classList.add("active");
 if(!u){renderAuth();restoreInputs();return}
 if(!u.classId){if(quizStateEmail!==u.email){quizState=null;quizStateEmail=u.email}renderOnboarding();restoreInputs();return}
 applyDecay(u); renderTabs(); if(tab==="home")renderHome(); else if(tab==="quests")renderQuests(); else if(tab==="classes")renderClasses(); else if(tab==="friends")renderFriends(); else renderProfile();
 if(!u.tutorialDone&&!$("#modalRoot").innerHTML){showTutorial(0)}
 maybeShowStorageToast();restoreInputs();}
// Preserve what the user is typing across a re-render (C5): a background
// cloudBoot must never wipe an in-progress input. The focused field is
// captured by id before the rebuild and its value (and caret) restored
// after. Anonymous nodes with no id cannot be tracked — they were never
// part of a form — so only real fields are preserved.
var preservedInput=null;
function captureInputs(){preservedInput=null;try{const ae=document.activeElement;if(ae&&ae.id&&(ae.tagName==="INPUT"||ae.tagName==="TEXTAREA"||ae.tagName==="SELECT")){preservedInput={id:ae.id,value:ae.value};try{preservedInput.selStart=ae.selectionStart;preservedInput.selEnd=ae.selectionEnd}catch(e){}}}catch(e){}}
function restoreInputs(){if(!preservedInput)return;const p=preservedInput;preservedInput=null;try{const el=document.querySelector("#"+p.id);if(!el)return;if("value" in el)el.value=p.value;if(el.focus)el.focus();if(p.selStart!=null&&el.setSelectionRange){try{el.setSelectionRange(p.selStart,p.selEnd)}catch(e){}}}catch(e){}}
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
function localAuth(email,pass,name,rem){if(authMode==="register"){if(db.users[email])return "exists";db.users[email]=newUser(email,pass,name);}
 else{const u=db.users[email];if(!u||!verifyPass(u,email,pass))return "invalid";upgradePass(u,email,pass);}
 setLocalSession(email,rem);saveDB();render();return null}
async function finishCloudLogin(authUser,email,pass,name,rem){const localUser=db.users[email]||null;let cloudRow;try{cloudRow=await cloudLoadProfile(authUser)}catch(e){const err=new Error("cloud profile load failed");err.cloudProfileLoadFailed=true;throw err}let u=cloudRow?rowToLocal(cloudRow,localUser):(localUser?Object.assign({},localUser):newUser(email,pass,name));u.supabaseId=authUser.id;u.email=email;setPass(u,email,pass);if(name)u.name=name;db.users[email]=u;/* m4: sync UI language from the merged cloud profile */if(u.lang){lang=u.lang;localStorage.setItem("zerank_lang",u.lang)}await cloudUpsertProfile(u);await cloudLoadFriendsAndChats(u);setLocalSession(email,rem);saveDB();render();return true}
async function doAuth(){const email=($("#authEmail").value||"").trim().toLowerCase(),pass=$("#authPass").value||"",name=($("#authName")?$("#authName").value:"")||"",rem=$("#rememberMe").checked;const err=$("#authErr");
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent=lang==="id"?"Email tidak valid.":"Invalid email.";return}
 if(pass.length<6){err.textContent=lang==="id"?"Password minimal 6 karakter.":"Password must be at least 6 characters.";return}
 if(sbOk()){
  try{
   let authRes;
   if(authMode==="register")authRes=await sb.auth.signUp({email:email,password:pass});
   else authRes=await sb.auth.signInWithPassword({email:email,password:pass});
   if(authRes&&authRes.error)throw authRes.error;
   let authUser=authRes&&authRes.data&&authRes.data.user;
   if(!authUser){const sess=await sb.auth.getSession();authUser=sess&&sess.data&&sess.data.session&&sess.data.session.user;}
   if(authUser){await finishCloudLogin(authUser,email,pass,name,rem);return;}
  }catch(e){
   // Profile SELECT failed after a successful sign-in: abort instead of
   // creating/upserting an empty profile over the cloud progress (x2).
   if(e&&e.cloudProfileLoadFailed){err.textContent=lang==="id"?"Gagal memuat profil dari server. Coba login lagi.":"Could not load your profile from the server. Please try again.";return}
   // Old local-only account logging in for the first time: Supabase has no
   // account for them yet. If the local password matches, create the
   // Supabase account now and migrate the local progress once.
   // The Supabase password may differ from the local one (e.g. registered
   // offline on a second device with another password). When the Supabase
   // account already exists with a different password, fall back to the
   // verified local login instead of rejecting the user.
   if(authMode==="login"&&db.users[email]&&verifyPass(db.users[email],email,pass)&&!isNetworkError(e)){
    try{
     const su=await sb.auth.signUp({email:email,password:pass});
     if(su&&su.error)throw su.error;
     let au=su&&su.data&&su.data.user;
     if(!au){const sess=await sb.auth.getSession();au=sess&&sess.data&&sess.data.session&&sess.data.session.user;}
     if(au){await finishCloudLogin(au,email,pass,name,rem);return;}
     const fail0=localAuth(email,pass,name,rem);if(!fail0)return;
    }catch(e2){if(e2&&e2.cloudProfileLoadFailed){err.textContent=lang==="id"?"Gagal memuat profil dari server. Coba login lagi.":"Could not load your profile from the server. Please try again.";return}if(isNetworkError(e2)){err.textContent=lang==="id"?"Tidak ada koneksi internet atau Supabase tidak terjangkau. Coba lagi.":"No internet connection or Supabase is unreachable. Try again.";return}const fail=localAuth(email,pass,name,rem);if(!fail)return;err.textContent=lang==="id"?"Email atau password salah.":"Invalid email or password.";return}
   }
   // Registering with an email that already exists in Supabase Auth must
   // NOT fall through to a local-only shadow account (the user would then
   // be locked out of their cloud account on this device). Surface it.
   if(authMode==="register"&&/already registered|user already exists/i.test(String((e&&(e.message||e))||""))){err.textContent=lang==="id"?"Email sudah terdaftar. Coba login.":"Email already registered. Try login.";return}
   if(!isNetworkError(e)){err.textContent=lang==="id"?"Email atau password salah.":"Invalid email or password.";return}
   // Network / Supabase unreachable. In login mode with no local account
   // there is nothing to fall back to — say so instead of "wrong password".
   // (With a local account, or in register mode, fall through to local
   // auth below so offline login / offline registration still works.)
   if(authMode==="login"&&!db.users[email]){err.textContent=lang==="id"?"Tidak ada koneksi internet atau Supabase tidak terjangkau. Coba lagi.":"No internet connection or Supabase is unreachable. Try again.";return}
  }
 }
 const fail=localAuth(email,pass,name,rem);
 if(fail==="exists")err.textContent=lang==="id"?"Email sudah terdaftar. Coba login.":"Email already registered. Try login.";
 else if(fail==="invalid")err.textContent=lang==="id"?"Email atau password salah.":"Invalid email or password.";}
async function doLogout(){quizState=null;quizStateEmail=null;if(cloudSyncTimer){clearTimeout(cloudSyncTimer);cloudSyncTimer=null}const u=currentUser();
 // Flush any pending changes to the cloud first, so a class/name/photo
 // change made moments ago is not lost. Bounded wait (5s) — if the cloud
 // is unreachable we still log out, and the local copy stays in storage.
 if(u&&u.supabaseId&&sbOk()){try{await Promise.race([cloudUpsertProfile(u).then(function(){return cloudSyncFriends(u)}),new Promise(function(r){setTimeout(r,5000)})])}catch(e){}}
 sbSignOut();db.session=null;persistLogout();render()}
function renderOnboarding(){if(!quizState)quizState={step:0,classScores:{},place:{},classId:null};
 $("#topTabs").innerHTML="";$("#bottomTabs").innerHTML="";
 if(quizState.step<8){const q=CLASS_Q[quizState.step];$("#app").innerHTML='<div class="card" style="max-width:640px;margin:20px auto"><p class="small">'+esc(t("onboardClass"))+' — '+(quizState.step+1)+'/8</p><h2>'+esc(q.q[lang]||q.q.en)+'</h2>'+q.o.map(([cid,en,id])=>'<button class="quizopt" onclick="answerClass(\''+cid+'\')">'+esc(lang==="id"&&id?id:en)+'</button>').join("")+'</div>';return}
 if(quizState.step<20){const i=quizState.step-8,q=PLACE_Q[i];$("#app").innerHTML='<div class="card" style="max-width:640px;margin:20px auto"><p class="small">'+esc(t("onboardPlace"))+' — '+(i+1)+'/12</p><h2>'+esc(q.q[lang]||q.q.en)+'</h2>'+PLACE_LABELS[lang].map((l,idx)=>'<button class="quizopt" onclick="answerPlace('+i+','+idx+')">'+esc(l)+'</button>').join("")+'</div>';return}
 const u=currentUser();$("#app").innerHTML='<div class="card center" style="max-width:640px;margin:20px auto"><h2>'+esc(t("onboardDone"))+'</h2><p>'+esc(u.classId?(classById(u.classId)||{name:""}).name:"")+' • '+esc(t("overall"))+': <b>'+displayOverallRank(u)+'</b></p><div class="btnrow" style="justify-content:center"><button class="btn" onclick="finishOnboarding()">'+esc(t("start"))+'</button></div></div>';}
let quizBusyUntil=0;
function quizAnswerGuard(){const now=Date.now();if(now<quizBusyUntil)return false;quizBusyUntil=now+300;return true}
function answerClass(cid){if(!quizAnswerGuard())return;quizState.classScores[cid]=(quizState.classScores[cid]||0)+1;quizState.step++;render()}
function answerPlace(i,val){if(!quizAnswerGuard())return;const q=PLACE_Q[i];quizState.place[q.stat]=(quizState.place[q.stat]||0)+val;quizState.step++;if(quizState.step===20){const u=currentUser();let best=null,bestN=-1;Object.entries(quizState.classScores).forEach(([k,v])=>{if(v>bestN){bestN=v;best=k}});u.classId=best;u.originClass=best;STATS.forEach(s=>{const total=quizState.place[s]||0;u.stats[s]=200+total*120});u.lastProfileEdit=Date.now();/* stamp so the 3 Dec B1 merge (newest edit wins) treats quiz results as a profile edit */saveDB()}render()}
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
function statBarPct(xp){const nx=nextRank(xp);if(!nx)return 100;const cur=RANKS.find(function(x){return x.r===rankForXP(xp)});const lo=cur?cur.min:0;return Math.max(0,Math.min(100,(xp-lo)/(nx.min-lo)*100))}
// Recommended quests: the class's own quests (cls-*) first, then the
// focus-stat generics. Without the ordering the generics fill the slice
// and class quests never appear (audit C9). The class guard is part of
// the filter in both Home and Quests.
function recommendedQuests(u,cls,n){const list=QUESTS.filter(function(q){return cls.focus.includes(q.stat)&&(!q.classId||q.classId===u.classId)});list.sort(function(a,b){const ac=a.classId===u.classId?0:1,bc=b.classId===u.classId?0:1;return ac-bc});return list.slice(0,n)}
function renderHome(){const u=currentUser();const tot=totalXP(u),or=displayOverallRank(u);const fl=flameFor(u.streak);const cls=classById(u.classId);
 const rec=cls?recommendedQuests(u,cls,4):[];
 const statsCard='<div class="card"><h3>'+esc(t("overall"))+'</h3>'+STATS.map(s=>{const xp=u.stats[s]||0,r=displayStatRank(u,s),nx=nextRank(xp);return '<div class="statrow" onclick="showLadder(\''+s+'\')"><div style="flex:1"><b>'+s+'</b> <span class="muted">'+xp+' XP'+(nx?' • '+nx.min+' XP → '+nx.r:'')+'</span><div class="bar"><i style="width:'+statBarPct(xp)+'%"></i></div></div>'+rankBadge(r)+'</div>'}).join("")+'</div>';
 const flameCard='<div class="card" style="cursor:pointer" onclick="showFlames()"><h3>'+esc(t("flameGallery"))+'</h3><div style="display:flex;gap:10px;align-items:center"><span class="flame" style="color:'+fl.color+';font-size:48px">🔥</span><div><b>'+fl.name+'</b> <span class="muted">— '+esc(fl.desc[lang]||fl.desc.en)+'</span><div class="small muted">'+esc(t("flameNow"))+' • '+u.streak+' '+esc(t("days"))+'</div></div><span style="margin-left:auto;font-size:20px">›</span></div></div>';
 $("#app").innerHTML='<div class="grid2"><div><div class="card center"><div style="margin-bottom:8px">'+avatarHtml(u,72)+'</div><div class="rankring rank-'+or+'" onclick="showLadder()"><div style="font-size:36px;font-weight:900">'+or+'</div><div class="small">'+esc(t("overall"))+'</div></div><h2 style="margin-bottom:4px">'+esc(u.name)+'</h2>'+(cls?'<div><span class="classpill" style="border-color:'+cls.color+';color:'+cls.color+';background:'+cls.color+'1a">'+cls.logo+esc(cls.name)+'</span></div><p class="classmotto">“'+esc(cls.desc[lang]||cls.desc.en)+'”</p>':'<p class="muted">'+(lang==="id"?"Belum ada class — pilih di tab Classes.":"No class yet — pick one in Classes.")+'</p>')+'<p class="muted">'+esc(t("streak"))+': <b>'+u.streak+' '+esc(t("days"))+'</b> • '+tot+' XP</p><div><span class="flame" style="color:'+fl.color+';font-size:'+fl.size+'px">🔥</span><div><b>'+fl.name+'</b> <span class="muted">— '+esc(fl.desc[lang]||fl.desc.en)+'</span></div></div></div>'
 +statsCard+flameCard+'</div>'
 +'<div><div class="card"><h3>'+esc(t("recommended"))+'</h3>'+rec.map(questCard).join("")+'</div></div></div>';
 tickActive();}
function showFlames(){const u=currentUser();
 modal('<h3>'+esc(t("flameGallery"))+'</h3><p class="muted">'+esc(t("flameNow"))+': <b>'+flameFor(u.streak).name+'</b> • '+esc(t("streak"))+': '+u.streak+' '+esc(t("days"))+'</p>'+FLAMES.map(f=>{const unlocked=u.streak>=f.day;return '<div style="display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid #232a3d"><span class="flame small '+(unlocked?"":"locked")+'" style="color:'+f.color+'">🔥</span><div><b>'+f.name+'</b> <span class="muted">— '+esc(t("streak"))+' '+f.day+' '+esc(t("days"))+'</span>'+(unlocked?"":' <span class="tag">🔒 '+esc(t("locked"))+'</span>')+'</div></div>'}).join("")+'<div class="btnrow"><button class="btn" onclick="closeModal()">OK</button></div>')}
function fmtDur(m){if(m>=1440){const d=m/1440;if(d===1)return lang==="id"?"1 hari":"1 day";return d+(lang==="id"?" hari":" days")}if(m>=60&&m%60===0){const h=m/60;if(h===1)return lang==="id"?"1 jam":"1 hour";return h+(lang==="id"?" jam":" hours")}return m+" min"}
function questCard(q){const u=currentUser();const done=completedToday(u).includes(q.id);const myRank=displayStatRank(u,q.stat);const tierIdx=RANKS.findIndex(x=>x.r===q.tier),myIdx=RANKS.findIndex(x=>x.r===myRank);const above=tierIdx>myIdx;const active=u.activeQuest&&u.activeQuest.questId===q.id;
 return '<div class="quest"><b>'+esc(q.title[lang]||q.title.en)+'</b><div class="meta"><span class="tag">'+q.stat+'</span><span class="tag tier-'+q.tier+'">Tier '+q.tier+'</span><span class="tag">'+fmtDur(q.minutes)+'</span><span class="tag">+'+q.xp+' XP</span>'+(q.classId?'<span class="tag">'+esc(CLASSES.find(c=>c.id===q.classId).name)+'</span>':"")+(above?'<span class="tag">'+esc(t("aboveRank"))+'</span>':"")+'</div><div class="btnrow">'+(done?'<span class="tag">✓ '+esc(t("questDone"))+'</span>':active?'<span class="tag">'+esc(t("active"))+' — <span data-countdown></span></span> <button class="btn secondary" onclick="cancelQuest()">'+esc(t("cancel"))+'</button> <button class="btn ghost" onclick="earlyFinish1(\''+q.id+'\')">'+esc(t("early"))+'</button>':'<button class="btn" onclick="startQuest(\''+q.id+'\')"> '+esc(t("startQuest"))+'</button>')+'</div></div>'}
let crossFilter=null;
function setCrossFilter(id){crossFilter=id;render()}
function dailyQuests(){const day=todayStr();let h=0;for(let i=0;i<day.length;i++)h=(h*31+day.charCodeAt(i))>>>0;let s=h||1;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let x=Math.imul(s^s>>>15,1|s);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};const pool=QUESTS.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));const tmp=pool[i];pool[i]=pool[j];pool[j]=tmp}const out=[],seen={};for(const q of pool){if(out.length>=3)break;if(seen[q.stat])continue;seen[q.stat]=1;out.push(q)}for(const q of pool){if(out.length>=3)break;if(!out.includes(q))out.push(q)}return out}
function renderQuests(){const u=currentUser();const cls=classById(u.classId)||NO_CLASS;const myQuests=QUESTS.filter(q=>!q.classId||q.classId===u.classId);const others=CLASSES.filter(c=>c.id!==u.classId);if(!crossFilter||!others.find(c=>c.id===crossFilter))crossFilter=others[0].id;const cross=QUESTS.filter(q=>q.classId===crossFilter);const daily=dailyQuests();
 $("#app").innerHTML='<div class="card"><h2>'+esc(t("quests"))+'</h2><p class="muted">'+esc(t("forClass"))+': <b style="color:'+cls.color+'">'+esc(cls.name)+'</b> — '+esc(cls.focus.join(" + "))+'</p></div><div class="card"><h3>'+esc(t("daily"))+' — '+todayStr()+'</h3><p class="muted">'+esc(t("dailyDesc"))+'</p>'+daily.map(questCard).join("")+'</div><div class="card"><h3>'+esc(t("recommended"))+'</h3>'+recommendedQuests(u,cls,6).map(questCard).join("")+'</div><div class="card"><h3>'+esc(t("cross"))+'</h3><p class="muted">'+esc(t("crossDesc"))+'</p><div class="btnrow">'+others.map(c=>'<button class="chip" style="'+(c.id===crossFilter?'background:'+c.color+';color:#111;border-color:'+c.color+';font-weight:800':'color:'+c.color+';border-color:'+c.color)+'" onclick="setCrossFilter(\''+c.id+'\')">'+esc(c.name)+'</button>').join("")+'</div>'+cross.map(questCard).join("")+'</div><div class="card"><h3>'+esc(t("allQuests"))+' ('+QUESTS.length+')</h3>'+QUESTS.map(questCard).join("")+'</div>';tickActive()}
function startQuest(id){const u=currentUser();if(u.activeQuest){toast(t("active"));return}if(completedToday(u).includes(id))return;const q=QUESTS.find(x=>x.id===id);if(!q)return;u.activeQuest={questId:id,endsAt:Date.now()+q.minutes*60000,startedAt:Date.now()};saveDB();render()}
function cancelQuest(){const u=currentUser();u.activeQuest=null;saveDB();render()}
function earlyFinish1(id){confirm2(t("warn1t"),t("warn1"),t("yesSure"),()=>earlyFinish2(id))}
function earlyFinish2(id){confirm2(t("warn2t"),t("warn2"),t("yesSure"),()=>finishQuest(id,true))}
function finishQuest(id,early){const u=currentUser();const q=QUESTS.find(x=>x.id===id);if(!q){if(u.activeQuest&&u.activeQuest.questId===id){u.activeQuest=null;saveDB()}render();return}if(!early&&u.activeQuest&&u.activeQuest.questId===id&&Date.now()<u.activeQuest.endsAt)return;if(completedToday(u).includes(id)){u.activeQuest=null;saveDB();render();return}
 // EX cap (bug fix 3 Dec 2026): a stat stops at 19,000 (shown SSS) until
 // its exam is passed (u.exams[stat]). XP for a capped stat is discarded;
 // the quest still counts as completed. After the exam the stat is EX
 // and XP flows again without a cap (see the EX design doc).
 var xpEarned=q.xp,statAtCap=false;
 if(!u.exams||!u.exams[q.stat]){const curStat=numStat(u.stats[q.stat]);if(curStat>=STAT_XP_CAP){statAtCap=true;xpEarned=0}else{u.stats[q.stat]=Math.min(STAT_XP_CAP,curStat+q.xp);xpEarned=u.stats[q.stat]-curStat}}
 else{u.stats[q.stat]=numStat(u.stats[q.stat])+q.xp}
 markCompleted(u,id);u.activeQuest=null;saveDB();
 // Only close the modal (and show the quest-done toast) when nothing else
 // is open, or when the open modal is the quest early-finish warning
 // itself. A tutorial / ladder / flames / friend-profile modal stays
 // exactly as it is — the XP is still awarded, the user just is not
 // interrupted (audit C7).
 const modalOpen=(($("#modalRoot").innerHTML||"")!=="");
 if(!modalOpen||modalKind==="quest-early"||modalKind==="toast"){closeModal();toast(statAtCap?t("statMax"):(t("questDone")+" +"+xpEarned+" XP — "+q.stat));}
 render()}
let activeTickIv=null;
function tickActive(){if(activeTickIv){clearInterval(activeTickIv);activeTickIv=null}const u=currentUser();if(!u||!u.activeQuest)return;const q=QUESTS.find(x=>x.id===u.activeQuest.questId);if(!q)return;activeTickIv=setInterval(()=>{const uu=currentUser();if(!uu||!uu.activeQuest){clearInterval(activeTickIv);activeTickIv=null;return}const left=uu.activeQuest.endsAt-Date.now();document.querySelectorAll("[data-countdown]").forEach(el=>{const s=Math.max(0,Math.floor(left/1000));el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")});if(left<=0){clearInterval(activeTickIv);activeTickIv=null;finishQuest(q.id,false)}},1000)}
// --- rank ladder ---
function showLadder(stat){const u=currentUser();const xp=stat?(u.stats[stat]||0):totalXP(u);const cur=stat?displayStatRank(u,stat):displayOverallRank(u);const nx=stat?nextRank(xp):nextRankTotal(xp);const ladder=stat?RANKS:OVERALL_RANKS;
 modal('<h3>'+esc(t("rankLadder"))+(stat?" — "+stat:"")+'</h3><p>'+esc(t("yourRank"))+': <b>'+cur+'</b> • '+xp+' XP'+(nx?' • '+esc(t("xpToNext"))+': '+(nx.min-xp)+' XP → '+nx.r:'')+'</p>'+ladder.map(x=>{const isCur=x.r===cur;return '<div class="statrow" style="cursor:default"><div><b>'+x.r+'</b> <span class="muted">'+x.min+' XP'+(x.r==="EX"?" • "+esc(t("exLocked")):"")+'</span>'+(x.r==="EX"?'<div class="small">'+esc(t("exNote"))+'</div>':"")+'</div>'+rankBadge(x.r)+(isCur?' <span class="tag">← '+esc(t("yourRank"))+'</span>':"")+'</div>'}).join("")+'<div class="btnrow"><button class="btn" onclick="closeModal()">OK</button></div>')}
// --- classes ---
function renderClasses(){const u=currentUser();$("#app").innerHTML='<div class="card"><h2>'+esc(t("classPage"))+'</h2><p class="muted">'+esc(t("forClass"))+'</p></div><div class="classgrid">'+CLASSES.map(c=>{const isMine=u.classId===c.id,isOrigin=u.originClass===c.id;const qs=QUESTS.filter(q=>q.classId===c.id);return '<div class="card"><div style="display:flex;gap:10px;align-items:center"><div class="classlogo" style="border-color:'+c.color+';color:'+c.color+'">'+c.logo+'</div><div><b style="color:'+c.color+'">'+c.name+'</b>'+(isMine?' <span class="tag">✓</span>':"")+(isOrigin?' <span class="tag">origin</span>':"")+'<div class="small">'+esc(c.desc[lang]||c.desc.en)+'</div><div class="small">Focus: '+c.focus.join(" + ")+'</div></div></div><div class="small" style="margin-top:8px">'+qs.map(q=>esc(q.title[lang]||q.title.en)).join(" • ")+'</div><div class="btnrow">'+(isMine?"":'<button class="btn secondary" onclick="requestClassChange(\''+c.id+'\')">'+esc(t("setClass"))+'</button>')+'</div></div>'}).join("")+'</div>'}
function requestClassChange(target){const u=currentUser();if(target===u.originClass){modal('<h3>'+esc(t("returnT"))+'</h3><p class="muted">'+esc(t("returnMsg"))+'</p><div class="btnrow"><button class="btn" onclick="applyClassChange(\''+target+'\')">'+esc(t("start"))+'</button><button class="btn secondary" onclick="closeModal()">'+esc(t("cancel"))+'</button></div>');return}
 modal('<h3>'+esc(t("changeWarnT"))+'</h3><p class="muted">'+esc(t("changeWarn"))+'</p><div class="btnrow"><button class="btn secondary" onclick="closeModal()">'+esc(t("keepClass"))+'</button><button class="btn" onclick="applyClassChange(\''+target+'\')">'+esc(t("changeAnyway"))+'</button></div>')}
function applyClassChange(target){const u=currentUser();u.classId=target;u.lastProfileEdit=Date.now();saveDB();closeModal();render()}
// --- friends leaderboard ---
// Friends only, by design: only accepted friends (plus yourself) ever appear
// here, so no stranger can see your rank. Sorted by total XP (overall
// ladder), tie-break: higher streak, then name A-Z (case-insensitive).
function leaderboardSort(rows){return rows.slice().sort(function(a,b){if(b.total!==a.total)return b.total-a.total;if(b.streak!==a.streak)return b.streak-a.streak;const an=(a.name||"").toLowerCase(),bn=(b.name||"").toLowerCase();return an<bn?-1:an>bn?1:0})}
function leaderboardEntries(u,resolve){resolve=resolve||otherUser;const rows=[{user:u,isMe:true,total:totalXP(u),streak:u.streak||0,name:u.name||u.email}];(u.friends||[]).forEach(function(f){if(f.status!=="accepted")return;const o=resolve(f.email);if(!o)return;rows.push({user:o,isMe:false,total:totalXP(o),streak:o.streak||0,name:o.name||o.email})});return leaderboardSort(rows)}
function leaderboardRow(e,pos){const u=e.user,tot=e.total,or=displayOverallRank(u);const cls=u.classId?CLASSES.find(function(c){return c.id===u.classId}):null;return '<div class="lb-row'+(e.isMe?" me":"")+'"><span class="lb-pos">#'+pos+'</span><span class="lb-av">'+avatarHtml(u,40)+'</span><span class="lb-main"><b>'+esc(e.name)+'</b>'+(e.isMe?' <span class="tag you">'+esc(t("you"))+'</span>':"")+(cls?' <span class="tag" style="color:'+cls.color+';border-color:'+cls.color+'">'+esc(cls.name)+'</span>':"")+'<span class="lb-sub muted">'+esc(t("streak"))+': '+(e.streak||0)+' '+esc(t("days"))+'</span></span><span class="lb-rank">'+rankBadge(or)+'<span class="lb-xp">'+tot+' XP</span></span></div>'}
function leaderboardHtml(u){const rows=leaderboardEntries(u);return '<div class="card"><h3>🏆 '+esc(t("leaderboard"))+'</h3>'+rows.map(function(e,i){return leaderboardRow(e,i+1)}).join("")+(rows.length>1?"":'<p class="muted">'+esc(t("noFriendsLb"))+'</p>')+'</div>'}
// --- friends ---
function renderFriends(){const u=currentUser();const accepted=u.friends.filter(f=>f.status==="accepted");const incoming=u.friends.filter(f=>f.status==="pending_in");const outgoing=u.friends.filter(f=>f.status==="pending_out");
 let html='<div class="card"><h2>'+esc(t("friends"))+'</h2><p class="muted">'+esc(t("addByEmail"))+'</p><div class="field"><input id="friendEmail" type="email" placeholder="friend@example.com"></div><div class="btnrow"><button class="btn" onclick="addFriend()">'+esc(t("addFriend"))+'</button></div><p class="small" id="friendErr" style="color:#ff8a80"></p></div>';
 html+=leaderboardHtml(u);
 if(incoming.length)html+='<div class="card"><h3>'+esc(t("incoming"))+'</h3>'+incoming.map(f=>friendRow(f,true)).join("")+'</div>';
 if(outgoing.length)html+='<div class="card"><h3>'+esc(t("outgoing"))+'</h3>'+outgoing.map(f=>{const o=otherUser(f.email);return '<div class="quest"><b>'+esc(o?o.name:f.email)+'</b>'+(o?' <span class="muted">'+esc(f.email)+'</span>':"")+'<div class="btnrow"><button class="btn secondary" data-act="cancel-friend-req" data-email="'+esc(f.email)+'">'+esc(t("cancel"))+'</button></div></div>'}).join("")+'</div>';
 html+='<div class="card"><h3>'+esc(t("friends"))+'</h3>'+(accepted.length?accepted.map(f=>friendRow(f,false)).join(""):'<p class="muted">'+esc(t("noFriends"))+'</p>')+'</div>';
 if(chatWith){const f=accepted.find(x=>x.email===chatWith);if(f)html+=chatHtml(f)}
 $("#app").innerHTML=html;}
function showFriendProfile(email){const o=otherUser(email);if(!o)return;const u=currentUser();const f=u.friends.find(function(x){return x.email===email});const tot=totalXP(o),or=displayOverallRank(o);const fl=flameFor(o.streak||0);const cls=o.classId?CLASSES.find(function(c){return c.id===o.classId}):null;
 modal('<div class="center"><div style="margin-bottom:8px">'+avatarHtml(o,72)+'</div><div class="rankring rank-'+or+'"><div style="font-size:36px;font-weight:900">'+or+'</div><div class="small">'+esc(t("overall"))+'</div></div><h2 style="margin-bottom:4px">'+esc(o.name)+'</h2>'+(cls?'<div><span class="classpill" style="border-color:'+cls.color+';color:'+cls.color+';background:'+cls.color+'1a">'+cls.logo+esc(cls.name)+'</span></div><p class="classmotto">“'+esc(cls.desc[lang]||cls.desc.en)+'”</p>':"")+'<p class="muted">'+esc(o.email)+'</p><p class="bio-text'+(o.bio?"":" muted")+'">'+(o.bio?esc(o.bio):esc(t("noBio")))+'</p><p class="muted">'+esc(t("streak"))+': <b>'+(o.streak||0)+' '+esc(t("days"))+'</b> • '+tot+' XP • 🔥 '+fl.name+'</p></div>'+STATS.map(function(s){const xp=o.stats[s]||0,r=displayStatRank(o,s);return '<div class="statrow" style="cursor:default"><div style="flex:1"><b>'+s+'</b> <span class="muted">'+xp+' XP</span><div class="bar"><i style="width:'+statBarPct(xp)+'%"></i></div></div>'+rankBadge(r)+'</div>'}).join("")+(f?'<p class="muted">🔥 '+esc(t("friendStreak"))+': <b>'+friendStreakNow(f)+'</b></p>':"")+'<div class="btnrow"><button class="btn" onclick="closeModal()">OK</button></div>')}
function friendRow(f,isIncoming){const other=otherUser(f.email);const name=other?other.name:f.email;const cls=other?CLASSES.find(c=>c.id===other.classId):null;const u=currentUser();const unread=(u.chats[f.email]||[]).filter(m=>m.from===f.email&&!m.read).length;const today=todayStr();const bothDone=(u.completed[today]||[]).length>0&&other&&((other.completed[today]||[]).length>0);const myDone=(u.completed[today]||[]).length>0;
 return '<div class="quest"><b>'+esc(name)+'</b> <span class="muted">'+esc(f.email)+'</span>'+(cls?' <span class="tag" style="color:'+cls.color+';border-color:'+cls.color+'">'+esc(cls.name)+'</span>':"")+(other?' <span class="tag">'+displayOverallRank(other)+' • '+totalXP(other)+' XP</span>':"")+'<div class="meta"><span class="tag">🔥 '+esc(t("friendStreak"))+': '+friendStreakNow(f)+'</span><span class="tag">'+esc(t("streak"))+': '+(other?other.streak:0)+'</span></div><p class="small">'+(bothDone?esc(t("bothDone")):myDone?esc(t("theirTurn")):esc(t("yourTurn")))+'</p><div class="btnrow">'+(isIncoming?'<button class="btn" data-act="respond-accept" data-email="'+esc(f.email)+'">'+esc(t("accept"))+'</button><button class="btn secondary" data-act="respond-decline" data-email="'+esc(f.email)+'">'+esc(t("decline"))+'</button>':'<button class="btn secondary" data-act="friend-profile" data-email="'+esc(f.email)+'">'+esc(t("profile"))+'</button><button class="btn" data-act="open-chat" data-email="'+esc(f.email)+'">'+esc(t("chat"))+(unread?' ('+unread+')':"")+'</button><button class="btn danger" data-act="remove-friend-ask" data-email="'+esc(f.email)+'">'+esc(t("remove"))+'</button>')+'</div></div>'}
async function addFriend(){const u=currentUser();const email=($("#friendEmail").value||"").trim().toLowerCase();const err=$("#friendErr");if(email===u.email){err.textContent=lang==="id"?"Tidak bisa menambah diri sendiri.":"You cannot add yourself.";return}if(u.friends.find(f=>f.email===email)){err.textContent=lang==="id"?"Sudah berteman / sudah ada permintaan.":"You are already friends / request already sent.";return}let other=db.users[email]||null;let otherId=(other&&other.supabaseId)||null;let rpcFailed=false;if(!other&&sbOk()){try{const res=await sb.rpc("lookup_profile_by_email",{p_email:email});if(res&&res.error){rpcFailed=true}else{const rows=res&&res.data;const row=Array.isArray(rows)?rows[0]:rows;if(row){const stats={};STATS.forEach(function(s){stats[s]=numStat(row.stats&&row.stats[s])});
// The RPC returns public columns only — no email by design. The email
// below comes from the input, never from the RPC result.
other={email:email,name:row.name||email,classId:row.class_id||null,originClass:row.origin_class||null,stats:stats,streak:row.streak||0,completed:{},avatar:row.avatar||null,bio:"",friends:[],chats:[]};otherId=row.id||null}}}catch(e){rpcFailed=true}}
// Deployment-ordering fallback (C6): if the RPC is not deployed yet (or
// the call failed) but profiles are still readable, fall back to the
// profile list — addFriend keeps working both before the SELECT policy
// lands (RPC missing, profiles open) and after it (RPC present). A
// successful RPC with no row means "no account" and is trusted as-is.
if(!other&&rpcFailed&&sbOk()){try{await cloudLoadProfiles();other=otherUser(email);if(other)otherId=(cloudProfiles[email]&&cloudProfiles[email].id)||otherId}catch(e){}}
if(!other){err.textContent=lang==="id"?"Belum ada akun ZeRank dengan email itu.":"No ZeRank account uses that email yet.";return}
// Cache the resolved profile (bug fix 3 Dec 2026): the friend's name must
// show immediately. cloudLoadProfiles cannot see the new friend yet —
// the friends rows are only upserted by cloudSyncFriends below, and the
// SELECT policy hides non-friends — so without this cache friendRow falls
// back to the raw email until a later sync resolves the profile. The next
// cloudLoadProfiles overwrites this entry with the fresh row.
if(otherId)cloudProfiles[email]={id:otherId,email:email,name:other.name||email,class_id:other.classId||null,origin_class:other.originClass||null,stats:other.stats||{},streak:other.streak||0,completed:other.completed||{},avatar:other.avatar||null,bio:other.bio||""};
u.friends.push({email,status:"pending_out",friendStreak:0,lastBothDate:null,createdAt:Date.now(),friendId:otherId,pendingSync:true});if(db.users[email])db.users[email].friends.push({email:u.email,status:"pending_in",friendStreak:0,lastBothDate:null,createdAt:Date.now()});saveDB();await cloudSyncFriends(u);render()}
async function respondFriend(email,accept){const u=currentUser();const other=db.users[email];const mine=u.friends.find(f=>f.email===email);if(!mine)return;if(accept){mine.status="accepted";if(other){const o=other.friends.find(f=>f.email===u.email);if(o)o.status="accepted"}}else{u.friends=u.friends.filter(f=>f.email!==email);if(other)other.friends=other.friends.filter(f=>f.email!==u.email);if(u.supabaseId){await cloudLoadProfiles();const otherId=mine.friendId||(cloudProfiles[email]&&cloudProfiles[email].id)||(other&&other.supabaseId);await cloudDeleteFriend(u.supabaseId,otherId);}}saveDB();await cloudSyncFriends(u);render()}
async function cancelFriendReq(email){const u=currentUser();const other=db.users[email];const mine=u.friends.find(f=>f.email===email);u.friends=u.friends.filter(f=>f.email!==email);if(other)other.friends=other.friends.filter(f=>f.email!==u.email);saveDB();if(u.supabaseId){await cloudLoadProfiles();const otherId=(mine&&mine.friendId)||(cloudProfiles[email]&&cloudProfiles[email].id)||(other&&other.supabaseId);await cloudDeleteFriend(u.supabaseId,otherId);}render()}
function removeFriendAsk(email){modal('<h3>'+esc(t("removeT"))+'</h3><p class="muted">'+esc(t("removeMsg"))+'</p><div class="btnrow"><button class="btn danger" data-act="remove-friend" data-email="'+esc(email)+'">'+esc(t("remove"))+'</button><button class="btn secondary" onclick="closeModal()">'+esc(t("cancel"))+'</button></div>')}
async function cloudDeleteChats(myId,otherId){if(!sbOk()||!myId||!otherId)return;try{await sb.from("chats").delete().eq("sender_id",myId).eq("receiver_id",otherId);await sb.from("chats").delete().eq("sender_id",otherId).eq("receiver_id",myId);}catch(e){}}
async function removeFriend(email){const u=currentUser();const other=db.users[email];const mine=u.friends.find(f=>f.email===email);u.friends=u.friends.filter(f=>f.email!==email);delete u.chats[email];if(other){other.friends=other.friends.filter(f=>f.email!==u.email);delete other.chats[u.email]}chatWith=null;saveDB();if(u.supabaseId){await cloudLoadProfiles();const otherId=(mine&&mine.friendId)||(cloudProfiles[email]&&cloudProfiles[email].id)||(other&&other.supabaseId);await cloudDeleteFriend(u.supabaseId,otherId);await cloudDeleteChats(u.supabaseId,otherId);}closeModal();render()}
function openChat(email){chatWith=email;const u=currentUser();(u.chats[email]||[]).forEach(m=>{if(m.from===email)m.read=true});saveDB();cloudMarkChatRead(u,email);render();setTimeout(()=>{const b=$("#chatBox");if(b)b.scrollTop=b.scrollHeight},50)}
function chatHtml(f){const u=currentUser();const msgs=u.chats[f.email]||[];const other=otherUser(f.email);
 return '<div class="card"><h3>'+esc(t("chat"))+' — '+esc(other?other.name:f.email)+'</h3><div class="chatbox" id="chatBox">'+(msgs.length?msgs.map(m=>'<div class="msg '+(m.from===u.email?"me":"")+'">'+esc(m.text)+'<div class="small">'+new Date(m.ts).toLocaleTimeString()+'</div></div>').join(""):'<p class="muted">—</p>')+'</div><div style="display:flex;gap:8px;margin-top:10px"><input id="chatInput" maxlength="1000" placeholder="'+esc(t("typeMsg"))+'" style="flex:1"><button class="btn" data-act="send-chat" data-email="'+esc(f.email)+'">'+esc(t("send"))+'</button></div></div>'}
function sendChat(email){const inp=$("#chatInput");const text=(inp.value||"").trim().slice(0,1000);if(!text)return;const u=currentUser();const other=db.users[email];const msg={id:"m"+Date.now().toString(36)+Math.random().toString(36).slice(2,8),from:u.email,text,ts:Date.now(),read:true};if(!u.chats[email])u.chats[email]=[];u.chats[email].push(msg);if(other){if(!other.chats[u.email])other.chats[u.email]=[];other.chats[u.email].push({...msg,read:false})}saveDB();cloudSendChat(u,email,msg);render();setTimeout(function(){const ci=$("#chatInput");if(ci&&ci.focus)ci.focus()},0)}
// --- profile photo ---
function avatarHtml(u,size){const av=safeAvatar(u.avatar);if(av)return '<img src="'+esc(av)+'" alt="" style="width:'+size+'px;height:'+size+'px;border-radius:50%;object-fit:cover;border:2px solid var(--border)">';return '<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:#262e42;display:inline-flex;align-items:center;justify-content:center;font-size:'+Math.round(size/2.5)+'px;font-weight:900;color:var(--muted)">'+esc((u.name||"?")[0].toUpperCase())+'</div>'}
function onAvatarFile(inp){const f=inp.files&&inp.files[0];if(!f)return;if(!f.type||f.type.indexOf("image/")!==0){toast(lang==="id"?"File harus berupa gambar.":"File must be an image.");return}if(f.size>5*1024*1024){toast(lang==="id"?"Ukuran foto maksimal 5 MB.":"Photo must be under 5 MB.");return}const rd=new FileReader();rd.onerror=function(){toast(lang==="id"?"Gagal membaca file foto. Coba lagi.":"Could not read the photo file. Try again.")};rd.onload=function(){const img=new Image();img.onerror=function(){toast(lang==="id"?"File gambar rusak atau tidak bisa dibuka.":"Image file is broken or cannot be opened.")};img.onload=function(){try{const max=256;let w=img.width,h=img.height;const sc=Math.min(1,max/Math.max(w,h));w=Math.max(1,Math.round(w*sc));h=Math.max(1,Math.round(h*sc));const cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.getContext("2d").drawImage(img,0,0,w,h);const u=currentUser();if(!u)return;u.avatar=cv.toDataURL("image/jpeg",0.85);u.lastProfileEdit=Date.now();saveDB();render()}catch(e){toast(lang==="id"?"Foto ini tidak bisa dipakai (mungkin mengandung konten luar).":"This photo cannot be used (it may reference external content).")}};img.src=rd.result};rd.readAsDataURL(f)}
function removeAvatar(){const u=currentUser();if(!u)return;u.avatar=null;u.lastProfileEdit=Date.now();saveDB();render()}
// --- profile ---
function renderProfile(){const u=currentUser();const s=db.session;const cls=classById(u.classId)||NO_CLASS;const org=classById(u.originClass)||NO_CLASS;const tot=totalXP(u),or=displayOverallRank(u);const fl=flameFor(u.streak||0);
 // Header: who you are.
 let html='<div class="card center"><div style="margin-bottom:8px">'+avatarHtml(u,88)+'</div><h2 style="margin:4px 0">'+esc(u.name)+'</h2><p class="muted" style="margin:0 0 8px">'+esc(u.email)+'</p>'+(u.classId?'<div><span class="classpill" style="border-color:'+cls.color+';color:'+cls.color+';background:'+cls.color+'1a">'+cls.logo+esc(cls.name)+'</span></div><p class="classmotto">“'+esc(cls.desc[lang]||cls.desc.en)+'”</p>':'<p class="muted">'+(lang==="id"?"Belum ada class — pilih di tab Classes.":"No class yet — pick one in Classes.")+'</p>')+'<p class="muted">'+esc(t("account"))+' • '+esc(t("session"))+': '+(s&&s.remember?esc(t("remembered")):esc(t("notRemembered")))+'</p></div>';
 // Bio: what you write about yourself.
 html+='<div class="card"><h3>'+esc(t("bio"))+'</h3>'+(u.bio?'<p class="bio-text">'+esc(u.bio)+'</p>':'<p class="muted">'+esc(t("noBio"))+'</p>')+'<div class="field"><textarea id="profBio" rows="3" maxlength="200" placeholder="'+esc(t("bioPlaceholder"))+'">'+esc(u.bio||"")+'</textarea></div><p class="small">'+esc(t("bioHint"))+'</p></div>';
 // Rank & stats summary.
 html+='<div class="card"><h3>'+esc(t("rankStats"))+'</h3><div class="grid3"><div class="statbox"><div class="small">'+esc(t("overall"))+'</div><div style="margin-top:6px">'+rankBadge(or)+'</div></div><div class="statbox"><div class="small">'+esc(t("totalXp"))+'</div><b>'+tot+' XP</b></div><div class="statbox"><div class="small">'+esc(t("streak"))+'</div><b>🔥 '+(u.streak||0)+' '+esc(t("days"))+'</b><div class="small">'+esc(fl.name)+'</div></div></div><p class="muted" style="margin-top:10px">Class: <b style="color:'+cls.color+'">'+esc(cls.name)+'</b> • Origin: <b style="color:'+org.color+'">'+esc(org.name)+'</b></p><div class="btnrow"><button class="btn secondary" onclick="setTab(\'classes\')">'+esc(t("classes"))+'</button></div></div>';
 // Settings: photo, name, language, tutorial, logout.
 html+='<div class="card"><h3>'+esc(t("settings"))+'</h3><div class="field"><label>'+esc(t("photo"))+'</label><input type="file" accept="image/*" onchange="onAvatarFile(this)"></div>'+(u.avatar?'<div class="btnrow"><button class="btn ghost" onclick="removeAvatar()">'+esc(t("removePhoto"))+'</button></div>':"")+'<p class="small">'+esc(t("photoNote"))+'</p><div class="field"><label>'+esc(t("name"))+'</label><input id="profName" value="'+esc(u.name)+'"></div><div class="field"><label>'+esc(t("language"))+'</label><select id="profLang"><option value="en" '+(lang==="en"?"selected":"")+'>English</option><option value="id" '+(lang==="id"?"selected":"")+'>Bahasa Indonesia</option></select></div><div class="btnrow"><button class="btn" onclick="saveProfile()">Save</button><button class="btn secondary" onclick="showTutorial(0)">'+esc(t("replayTut"))+'</button><button class="btn danger" onclick="doLogout()">'+esc(t("logout"))+'</button></div></div>';
 $("#app").innerHTML=html}
function saveProfile(){const u=currentUser();const nameEl=$("#profName");const nm=nameEl?(nameEl.value||"").trim().slice(0,200):"";if(nm)u.name=nm;const bioEl=$("#profBio");if(bioEl)u.bio=cleanBio(bioEl.value);u.lastProfileEdit=Date.now();const l=$("#profLang").value;lang=l;u.lang=l;localStorage.setItem("zerank_lang",l);saveDB();render()}
// Delegated clicks for buttons whose argument is user-controlled data
// (an email). Inline onclick="fn('...email...')" is unsafe: esc() is
// HTML-escaping, but the browser decodes entities inside attribute values
// before the JS engine parses the handler, so an apostrophe in an email
// breaks out of the JS string. A data-* attribute carries the value as a
// plain string instead — it is never parsed as code.
document.addEventListener("click",function(e){const el=e.target&&e.target.closest?e.target.closest("[data-act]"):null;if(!el)return;const act=el.getAttribute("data-act"),email=el.getAttribute("data-email")||"";if(act==="respond-accept")respondFriend(email,true);else if(act==="respond-decline")respondFriend(email,false);else if(act==="friend-profile")showFriendProfile(email);else if(act==="open-chat")openChat(email);else if(act==="remove-friend-ask")removeFriendAsk(email);else if(act==="remove-friend")removeFriend(email);else if(act==="cancel-friend-req")cancelFriendReq(email);else if(act==="send-chat")sendChat(email)});
// --- init ---
$("#langEn").onclick=()=>{lang="en";localStorage.setItem("zerank_lang","en");const u=currentUser();if(u){u.lang="en";u.lastProfileEdit=Date.now();saveDB()}render()};
$("#langId").onclick=()=>{lang="id";localStorage.setItem("zerank_lang","id");const u=currentUser();if(u){u.lang="id";u.lastProfileEdit=Date.now();saveDB()}render()};
$("#logoutBtn").onclick=doLogout;
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&$("#chatInput")&&document.activeElement===$("#chatInput"))sendChat(chatWith)});
setInterval(()=>{const u=currentUser();if(u&&u.activeQuest&&Date.now()>=u.activeQuest.endsAt){finishQuest(u.activeQuest.questId,false)}},5000);
render();
cloudBoot();
