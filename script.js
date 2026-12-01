/* ==========================================================================
   ★★★  KONFIGURASI TEKS — EDIT BAGIAN INI SAJA UNTUK MENGUBAH CERITA  ★★★
   - Tiap string = satu kotak dialog.
   - Awalan "Nama|" di depan kalimat mengganti nama pembicara (contoh: "Snoopy|Woof!").
     Tanpa awalan, nama pembicara = default bagian tersebut.
   - Jangan hapus tanda kutip atau koma di antara kalimat.
   ========================================================================== */
const CFG={
  /* Layar judul */
  title:"Petualangan Le Petite Princess Defita",
  subtitle:"Sebuah petualangan kecil di antara bintang-bintang, hanya untuk hari istimewamu.",
  startBtn:"Mulai Petualangan",

  /* Nama item kejutan (4 item) */
  items:{kue:"Kue Ulang Tahun",kado:"Kado Spesial",bintang:"Bintang Harapan",lilin:"Lilin Cahaya"},

  /* Dialog Defita (tokoh utama) */
  defita:{
    start:[
      "Bengjirrr, kok tiba-tiba aku jadi karakter game? Ya sudahlah, eh—ada kucing!",
      "Wah... langit malam ini hangat sekali. Planet-planet kecil itu seperti pelan-pelan memanggil namaku.",
      "Mulai dari mawar di dekat sini dulu, ya. Hal yang kita rawat dengan tulus itulah yang jadi paling istimewa."
    ],
    waterRose:[
      "Maaf ya mawar, aku telat nyiram. Jangan ngambek dulu, durimu kelihatan galak banget.",
      "Pelan-pelan ya, mawar kecil... satu tetes untukmu, satu tetes untuk bintang-bintang yang mengintip dari atas."
    ],
    roseDone:[
      "Mawarnya sekarang kelihatan sombong banget. Boleh sih, kamu memang cantik.",
      "Mawarnya bersinar hangat. Terima kasih sudah tumbuh dengan sabar di planet sekecil ini."
    ],
    q1Done:[
      "Mawar sudah segar dan tiga anak kucing ikut denganku. Lihat! Jembatan bintangnya langsung muncul!",
      "Dua planet lagi menunggu: rumah kecil merah di atas, dan taman mercusuar di bawah. Josjis."
    ],
    q2Done:[
      "Kue, kado, bintang, lilin... aku resmi jadi kurir paling profesional se-galaksi.",
      "Semuanya sudah lengkap! Saatnya menemui Maruko di mercusuar sebelum keburu dingin."
    ],
    lightOff:[
      "Mercusuarnya mati lampu. Kayaknya lupa bayar token listrik, deh.",
      "Mercusuar bintangnya padam. Mungkin Maruko tahu cara menyalakannya lagi."
    ],
    lightOn:[
      "Cahayanya tembus sampai ke planet jauh di sana. Jembatan menuju Planet Pesta sudah terbuka!"
    ],
    lit:[
      "Mercusuarnya menyala terang! Jembatan cahaya terbentang ke kanan... menuju Planet Pesta."
    ],
    party:[
      "Eh, ada apa ini? Semua orang mendadak ada di sini...",
      "Tunggu, ini bukan mimpi, kan? Gokil."
    ]
  },

  /* Dialog Snoopy (planet atas) */
  snoopy:{
    pop:[
      "Snoopy|ZZZ... zzz... (Rumah merah itu bergetar, lalu DUAR!) Woof?!",
      "Defita|AAAH! Snoopy?! Kukira rumahnya kosong, ternyata kamu ngumpet dari tadi!",
      "Snoopy|Woof! (Artinya: Aku sudah nunggu dua jam. Mana kuenya? Jangan cuma datang bawa angin.)",
      "Woodstock|Cit cit! (Dia terbang berputar-putar sambil ketawa puas.)"
    ],
    intro:[
      "Snoopy|Woof! (Dia menguap lebar di atas rumah merahnya, pura-pura sedang menulis mahakarya novel.)",
      "Defita|Halo, Snoopy! Lagi nulis apa di atas atap?",
      "Snoopy|Woof woof. (Artinya: Breshek! Belum jam 5. Jangan ganggu kecuali bawa camilan.)",
      "Woodstock|Cit cit cit! (Dia menunjuk ke arah sesuatu yang mengintip di dekat pohon.)",
      "Snoopy|Woof! (Snoopy menyerahkan Lilin Cahaya dengan gaya pilot tempur paling keren sejagat.)"
    ],
    again:[
      "Snoopy|Woof! (Dia pura-pura mengetik: 'Pada malam yang gelap gulita...' lalu ketiduran lagi di tengah kalimat.)",
      "Snoopy|Woof... (Dia kembali tidur sambil memeluk mangkuk makannya erat-erat.)",
      "Woodstock|Cit! (Semangat nyarinya ya, Defita!)"
    ]
  },

  /* Dialog Maruko (planet bawah) + pesan kuis */
  maruko:{
    pop:[
      "Maruko|WAAAAA~! (Maruko jatuh dari langit sambil memeluk semangka.) Sampai! Pendaratan sempurna!",
      "Defita|Maruko?! Kamu jatuh dari mana tadi?!",
      "Maruko|Dari atas! Tadi niatnya mau tidur siang di awan, eh awannya bocor. Hehe~"
    ],
    intro:[
      "Maruko|Wah, ada tamu dari planet mawar! Aku Maruko, penjaga taman dan mercusuar super penting di sini.",
      "Maruko|Katanya ada yang ulang tahun? Aku sudah sembunyiin kado sama bintang harapan di taman ini. Cari yang berkilau ya!"
    ],
    hint:[
      "Maruko|Kalau barangnya belum lengkap, mercusuarnya ngambek. Serius, dia gampang baper!",
      "Maruko|Kumpulkan dulu keempat benda ulang tahun: kue, kado, bintang harapan, dan lilin. Planet di atas punya satu, sisanya ada di sekitar sini. Semangat!"
    ],
    quizStart:[
      "Maruko|Keren, semuanya sudah terkumpul! Sekarang tiga teka-teki singkat dulu biar mercusuar bintangnya mau nyala."
    ],
    right:[
      "Maruko|Benar! Kamu pintar juga, ya—lebih pintar dari nilai ulangan matematikaku!"
    ],
    wrong:"Hmm... jawaban yang penuh keberanian! Tapi masih salah. Coba lagi, jangan nyerah sebelum snack habis.",
    lit:[
      "Maruko|Lihat tuh! Mercusuarnya nyala dan membangunkan jembatan ke Planet Pesta. Sana pergi, mereka semua sudah nungguin kamu!"
    ],
    again:[
      "Maruko|Pssst, aku nggak bocorin apa-apa soal pesta, ya. Ayo cepetan nyebrang, jangan ngelihatin aku mulu!",
      "Maruko|Langsung ke Planet Pesta aja! Aku nyusul di belakang, janji deh!"
    ]
  },

  /* Dialog kucing: Haruna, Kebin, Chimank */
  cats:{
    haruna:[
      "Haruna|Jidat kamu lebar juga ya, lumayan buat landasan pesawat.",
      "Haruna|Mau apa sih? Aku lagi sibuk menatap kosong. Ini tugas negara, tahu.",
      "Haruna|Hssss! Jangan sembarangan nyentuh bulu mewahku. ...Ya sudah, satu elusan saja. Jangan bilang siapa-siapa.",
      "Haruna|Mrawrr... Ngapain lihat-lihat? Mau kena cakar?"
    ],
    kebin:[
      "Kebin|Aku bukan kotor, ini gaya punk pro-max! Kucing mahal mana paham.",
      "Kebin|Meong! Habis berguling di debu bintang nih. Kotor dikit, bahagia banyak!",
      "Kebin|Ayo kejar aku! ...Eh nggak jadi deh, capek. Eh, ayo aja!",
      "Kebin|Eh buset, bocah masih disokin bae."
    ],
    chimank:[
      "Chimank|(Dia sembunyi di balik mawar... tapi ekornya kelihatan jelas dari tadi.)",
      "Chimank|Mrrp... (Dia pura-pura jaim, padahal diam-diam nyodorin kepala minta diusap.)",
      "Chimank|Jangan culik aku ya, tuan putri."
    ]
  },

  /* Teka-teki (a = nomor jawaban benar, mulai dari 0). Boleh tambah/kurangi. */
  quiz:[
    {q:"Kata Chimank, hal yang paling penting kadang nggak kelihatan sama mata. Dengan apa kita bisa merasakannya?",o:["Teleskop","Hati","Kacamata"],a:1},
    {q:"Apa yang bikin mawar kamu jadi begitu istimewa di planet kecil itu?",o:["Durinya yang tajam","Warnanya yang paling merah","Waktu dan perhatian yang kamu kasih buat merawatnya"],a:2},
    {q:"Siapa kucing yang jabrig, jelek, bau, mukanya kayak kartun mana pemarah lagi, padahal diam-diam paling penyayang?",o:["Kebin","Haruna","Chimank"],a:1}
  ],

  /* Surat ulang tahun (layar akhir) */
  letter:{
    to:"Untuk Defita,",
    paras:[
      "Pada suatu malam, di sebuah planet yang sangat kecil, ada seseorang yang bikin dunia di sekitarnya terasa jauh lebih hangat. Namanya Defita.",
      "Orang dewasa sering sibuk menghitung angka, tapi bintang-bintang lebih suka orang sepertimu: yang menebarkan kasih sayang di sekelilingnya, tertawa lepas, dan bikin hal sederhana jadi terasa istimewa.",
      "Kata Kebin yang sok punk itu, kita selamanya bertanggung jawab atas apa yang sudah kita sayangi dan jaga. Semoga kamu selalu dijaga oleh orang-orang yang sayang sama kamu, persis seperti caramu menjaga mereka.",
      "All of these stars are shining just for you. Selamat ulang tahun, Defita. Semoga tahun barumu penuh tawa, hangatnya kasih sayang, dan hal-hal baik yang nggak selalu kelihatan oleh mata—tapi selalu terasa di hati."
    ],
    sign:"— dari seseorang yang sayang padamu, peace love and gawl"
  }
};
/* ========================  AKHIR KONFIGURASI  ======================== */

/* ---------- dasar ---------- */
const W=480,H=270,WW=1040,WH=640;
const cv=document.getElementById('g'),cx=cv.getContext('2d');cv.width=W;cv.height=H;
const $=i=>document.getElementById(i);
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const rnd=(a,b)=>a+Math.random()*(b-a);
function fit(){const s=Math.min(innerWidth/W,innerHeight/H);cv.style.width=W*s+'px';cv.style.height=H*s+'px'}
addEventListener('resize',fit);fit();

/* ---------- sprite pixel art (32x32) ---------- */
function defita(dir,f){return mk(32,32,g=>{
  const H1='#4b2e22',H2='#6b4332',SK='#ffe3d3',PK='#ff7eb6',PL='#ffb6d6',LP='#d99a2b',LS='#5a3510',LN='#fff4ea',l=f?3:4,r=f?4:3;
  R(g,11,27,4,l,'#4a3f8a');R(g,17,27,4,r,'#4a3f8a');R(g,11,27+l,4,1,'#fff');R(g,17,27+r,4,1,'#fff');
  if(dir==='s'){
    R(g,7,3,16,19,H1);R(g,11,20,10,8,PK);R(g,11,20,10,2,PL);R(g,13,21,5,6,PK);R(g,13,26,4,2,SK);
    R(g,13,8,9,12,SK);R(g,9,3,15,8,H1);R(g,8,9,5,11,H1);
    R(g,10,13,6,1,LP);R(g,16,12,7,5,LP);R(g,17,13,5,3,LN);R(g,16,12,1,1,LS);R(g,20,16,1,1,LS);R(g,22,12,1,1,LS);R(g,20,14,1,2,'#2a1810');
    R(g,22,16,1,1,'#f0b49c');R(g,19,18,2,1,'#c2566b');R(g,17,17,2,1,'#ffb0b0');return}
  if(dir==='u'){R(g,7,3,18,19,H1);R(g,10,5,5,1,H2);R(g,17,8,4,1,H2);R(g,10,20,12,8,PK);R(g,10,20,12,2,PL);R(g,8,21,2,5,PK);R(g,22,21,2,5,PK);R(g,8,26,2,2,SK);R(g,22,26,2,2,SK);return}
  R(g,10,20,12,8,PK);R(g,10,20,12,2,PL);R(g,15,23,2,2,PL);R(g,8,21,2,5,PK);R(g,22,21,2,5,PK);R(g,8,26,2,2,SK);R(g,22,26,2,2,SK);
  R(g,7,4,18,18,H1);R(g,9,8,14,12,SK);R(g,14,20,4,1,SK);R(g,8,3,16,8,H1);R(g,10,5,5,1,H2);
  R(g,9,12,6,5,LP);R(g,17,12,6,5,LP);R(g,10,13,4,3,LN);R(g,18,13,4,3,LN);R(g,15,13,2,1,LP);
  R(g,9,12,1,1,LS);R(g,12,16,1,1,LS);R(g,17,14,1,1,LS);R(g,21,12,1,1,LS);R(g,22,16,1,1,LS);
  R(g,12,14,1,2,'#2a1810');R(g,19,14,1,2,'#2a1810');R(g,10,18,2,1,'#ffb0b0');R(g,20,18,2,1,'#ffb0b0');R(g,15,18,2,1,'#c2566b')})}
function marukoS(){return mk(32,32,g=>{
  const K='#15121c',SK='#ffe6d0',RD='#e63946';
  R(g,12,29,3,3,SK);R(g,17,29,3,3,SK);R(g,11,31,5,1,'#fff');R(g,16,31,5,1,'#fff');
  R(g,10,20,12,6,'#fff');R(g,12,20,2,6,RD);R(g,18,20,2,6,RD);R(g,9,25,14,5,RD);
  R(g,8,21,2,3,'#fff');R(g,22,21,2,3,'#fff');R(g,8,24,2,2,SK);R(g,22,24,2,2,SK);
  R(g,6,5,20,15,K);R(g,9,9,14,11,SK);R(g,8,3,16,7,K);
  R(g,9,10,2,2,K);R(g,12,10,1,1,K);R(g,15,10,2,2,K);R(g,19,10,1,2,K);R(g,21,10,2,2,K);
  R(g,12,13,2,3,K);R(g,19,13,2,3,K);R(g,12,13,1,1,'#fff');R(g,19,13,1,1,'#fff');
  R(g,10,16,2,1,'#ff8a8a');R(g,21,16,2,1,'#ff8a8a');R(g,15,17,2,1,'#c2566b');R(g,6,17,3,3,K);R(g,23,17,3,3,K)})}
function dog(sn){return mk(48,48,g=>{
  for(let i=0;i<13;i++){const w=8+Math.round(i*2.4);R(g,24-(w>>1),14+i,w,1,i%3?'#d94a3a':'#a8281d')}
  R(g,8,27,32,19,'#c0392b');R(g,8,27,32,2,'#8f1d14');R(g,19,32,10,14,'#2a1020');R(g,20,31,8,1,'#2a1020');
  if(sn){R(g,12,8,16,7,'#fff');R(g,9,9,4,2,'#fff');R(g,26,4,9,9,'#fff');R(g,34,7,4,4,'#fff');R(g,37,7,2,2,'#111');R(g,25,5,3,9,'#111');R(g,31,7,1,2,'#111');R(g,28,12,6,3,'#fff');R(g,16,13,3,3,'#fff')}})}
function snoopyS(){return mk(32,32,g=>{R(g,22,18,4,3,'#fff');R(g,10,16,12,11,'#fff');R(g,11,26,4,3,'#fff');R(g,17,26,4,3,'#fff');R(g,11,17,10,2,'#e63946');R(g,9,6,14,11,'#fff');R(g,6,6,4,11,'#111');R(g,22,6,4,11,'#111');R(g,12,11,8,5,'#fff');R(g,14,11,4,2,'#111');R(g,12,8,2,2,'#111');R(g,18,8,2,2,'#111');R(g,15,15,2,1,'#e87a90')})}
const wood=mk(10,10,g=>{R(g,2,3,6,5,'#ffd23f');R(g,4,1,2,2,'#ffd23f');R(g,5,4,1,1,'#222');R(g,8,5,2,2,'#f39a3d');R(g,3,8,1,2,'#f39a3d');R(g,5,8,1,2,'#f39a3d')});
function lh(l){return mk(32,64,g=>{for(let i=0;i<36;i++)R(g,10-(i>>4),24+i,12+(i>>4)*2,1,i%12<6?'#f4f0ff':'#6a7fd8');R(g,7,16,18,8,'#2a1a5a');R(g,10,18,12,5,l?'#fff2a8':'#4a3a7a');R(g,6,12,20,4,'#e63946');R(g,10,8,12,4,'#e63946');R(g,15,0,2,8,'#ffd23f');R(g,12,60,8,4,'#3a2a6a')})}
const roseS=mk(24,32,g=>{R(g,6,27,12,4,'#6a4a8a');R(g,11,14,2,13,'#2f9e5a');R(g,6,19,5,3,'#3ad17d');R(g,13,21,5,3,'#3ad17d');R(g,8,7,8,8,'#e63946');R(g,10,9,4,4,'#ff6b7a');R(g,11,5,2,3,'#c0283a');g.strokeStyle='rgba(200,230,255,.6)';g.strokeRect(4.5,3.5,15,24)});
const treeS=mk(32,48,g=>{R(g,14,30,4,16,'#5a3a2a');R(g,5,18,22,14,'#3d2a7a');R(g,9,8,14,14,'#4a34a0');R(g,12,3,8,8,'#5a42b8');R(g,10,24,3,3,'#ffe27a');R(g,19,16,3,3,'#ffe27a');R(g,14,9,2,2,'#ffe27a')});
const IS={
  kue:mk(16,16,g=>{R(g,2,8,12,6,'#f7c9a0');R(g,2,6,12,3,'#fff');R(g,2,10,12,1,'#ff7eb6');R(g,7,3,2,3,'#e63946')}),
  kado:mk(16,16,g=>{R(g,2,6,12,9,'#6ac4ff');R(g,7,6,2,9,'#ff7eb6');R(g,2,9,12,2,'#ff7eb6');R(g,4,3,4,3,'#ff7eb6');R(g,8,3,4,3,'#ff7eb6')}),
  bintang:mk(16,16,g=>{R(g,7,1,2,14,'#ffd23f');R(g,1,6,14,4,'#ffd23f');R(g,4,4,8,8,'#ffd23f');R(g,6,6,4,4,'#fff6b0')})};
function cat(o,f){return mk(32,32,g=>{
  const B=o.b,D=o.d||B,L=o.l||B,P=o.p||B,t=f?1:0;
  R(g,23,17+t,3,9,D);R(g,25,15+t,3,4,D);R(g,9,17,14,10,B);R(g,13,20,6,7,L);R(g,10,26,4,3,P);R(g,18,26,4,3,P);
  if(o.big)R(g,7,17,18,4,L);
  R(g,8,8,16,11,B);R(g,8,5,4,4,D);R(g,20,5,4,4,D);R(g,9,6,2,2,'#f4a6b8');R(g,21,6,2,2,'#f4a6b8');
  if(o.big){R(g,6,10,2,7,B);R(g,24,10,2,7,B);R(g,8,3,2,3,D);R(g,22,3,2,3,D)}
  if(o.m)R(g,11,9,10,9,o.m);R(g,12,14,8,5,L);
  if(o.s){R(g,15,8,2,3,o.s);R(g,11,9,1,2,o.s);R(g,20,9,1,2,o.s);R(g,9,20,3,1,o.s);R(g,20,21,3,1,o.s)}
  if(o.dirt){R(g,10,19,3,3,'#7a5a3a');R(g,19,22,4,3,'#7a5a3a');R(g,21,9,2,2,'#7a5a3a')}
  R(g,11,12,3,3,o.ec);R(g,18,12,3,3,o.ec);R(g,12,12,1,3,'#111');R(g,19,12,1,3,'#111');
  if(o.angry){R(g,10,10,3,1,'#111');R(g,13,11,1,1,'#111');R(g,19,10,3,1,'#111');R(g,18,11,1,1,'#111')}
  R(g,15,16,2,1,'#e87a90');R(g,5,16,4,1,'#fff8');R(g,23,16,4,1,'#fff8')})}
const CAT={
  haruna:{b:'#8a6a4a',d:'#4a3424',l:'#e8d8c0',s:'#4a3424',big:1,angry:1,ec:'#d4e04a'},
  kebin:{b:'#f39a3d',d:'#d9791f',l:'#ffd9a0',s:'#d9791f',dirt:1,ec:'#4a9a3a'},
  chimank:{b:'#efe3cf',d:'#8a7868',l:'#fff',m:'#a89684',p:'#fff',ec:'#5aa9ff'},
  k1:{b:'#2a2a3a',d:'#1a1a28',l:'#2a2a3a',p:'#fff',ec:'#ffd23f'},
  k2:{b:'#fff',d:'#c9a46a',l:'#fff',s:'#c9a46a',ec:'#3a8a5a'},
  k3:{b:'#b8b8c8',d:'#7a7a90',l:'#e8e8f0',s:'#7a7a90',ec:'#4a9a3a'}};
const SPC={};for(const k in CAT)SPC[k]=[cat(CAT[k],0),cat(CAT[k],1)];
const SP={d:[defita('d',0),defita('d',1)],u:[defita('u',0),defita('u',1)],s:[defita('s',0),defita('s',1)]};
const MRK=marukoS(),SNS=snoopyS(),DOG=[dog(0),dog(1)],LH=[lh(0),lh(1)];

/* ---------- dunia ---------- */
const PL=[{x:200,y:260,rx:120,ry:75},{x:520,y:110,rx:105,ry:65},{x:520,y:420,rx:115,ry:70},{x:860,y:260,rx:140,ry:85}];
const BR=[{a:[285,215],b:[440,130],k:1},{a:[285,310],b:[430,390],k:1},{a:[625,395],b:[770,320],k:2}];
const OB=[[105,212,38,18],[540,100,42,19],[200,240,10,6],[585,420,12,6],[860,305,24,6],[105,204,6,4],[285,245,6,4],[470,150,6,4],[590,78,6,4],[450,380,6,4],[470,470,6,4],[795,205,6,4],[940,300,6,4]];
const TR=OB.slice(5).map(o=>[o[0],o[1]]);
const LAND=mk(WW,WH,g=>{
  PL.forEach(p=>{
    g.fillStyle='#1c1238';g.beginPath();g.moveTo(p.x-p.rx,p.y+20);g.quadraticCurveTo(p.x,p.y+20+p.ry*2.2,p.x+p.rx,p.y+20);g.fill();
    g.fillStyle='#33236a';g.fillRect(p.x-p.rx,p.y,p.rx*2,22);g.beginPath();g.ellipse(p.x,p.y+22,p.rx,p.ry,0,0,7);g.fill();
    g.fillStyle='#2f6b68';g.beginPath();g.ellipse(p.x,p.y,p.rx,p.ry,0,0,7);g.fill();
    g.fillStyle='#3f8a7e';g.beginPath();g.ellipse(p.x,p.y-3,p.rx-6,p.ry-5,0,0,7);g.fill()});
  const hill=(x,y,rx,ry,h)=>{g.fillStyle='#24605c';g.fillRect(x-rx,y,rx*2,h);g.beginPath();g.ellipse(x,y+h,rx,ry,0,0,7);g.fill();g.fillStyle='#55b08f';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
  hill(540,92,40,17,9);hill(105,205,32,14,8);
  g.fillStyle='#b78cff';g.beginPath();g.ellipse(860,272,58,26,0,0,7);g.fill();g.fillStyle='#8a63d8';g.beginPath();g.ellipse(860,272,52,22,0,0,7);g.fill();
  const id=g.getImageData(0,0,WW,WH),d=id.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>127?255:0;g.putImageData(id,0,0);
  const cols=['#a8f0c8','#ffd98a','#ff9ac8','#fff'];
  PL.forEach((p,pi)=>{for(let i=0;i<70;i++){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*.85,x=p.x+Math.cos(a)*p.rx*r|0,y=p.y+Math.sin(a)*p.ry*r|0;
    if(OB.slice(0,2).some(o=>((x-o[0])/o[2])**2+((y-o[1])/o[3])**2<1.3))continue;
    R(g,x,y+2,1,3,'#2a8a5a');R(g,x,y,2,2,cols[i%4]);if(pi==2&&i%2)R(g,x+3,y+1,2,2,cols[(i+1)%4])}})});
function segd(x,y,b){const[ax,ay]=b.a,[bx,by]=b.b,dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-ax-t*dx,y-ay-t*dy)}
const S={rose:0,kit:0,q1:0,q2:0,items:{},sn:0,mr:0,quiz:0,lit:0,fin:0,bo:{1:0,2:0}},BV={1:0,2:0};let PA=0;
function walk(x,y){
  let ok=PL.some(p=>((x-p.x)/(p.rx-6))**2+((y-p.y)/(p.ry-5))**2<1);
  if(!ok)ok=BR.some(b=>BV[b.k]>.95&&segd(x,y,b)<9);
  return ok&&!OB.some(o=>((x-o[0])/o[2])**2+((y-o[1])/o[3])**2<1)}
const P={x:200,y:288,dir:'d',fl:0,t:0,mv:0},TRL=[],FOL=[];
const CT=[
  {id:'haruna',x:245,y:225,sp:0,nm:'Haruna',sc:1.15},{id:'kebin',x:135,y:290,sp:38,nm:'Kebin',sc:1},{id:'chimank',x:195,y:200,sp:12,nm:'Chimank',sc:1},
  {id:'k1',x:150,y:245,sp:10,kit:1,sc:.75},{id:'k2',x:260,y:292,sp:10,kit:1,sc:.75},{id:'k3',x:175,y:325,sp:10,kit:1,sc:.75}];
CT.forEach(c=>{c.hx=c.x;c.hy=c.y;c.tx=c.x;c.ty=c.y;c.w=rnd(0,2);c.fl=0;c.mv=0;c.n=0});
const ITEMS=[{k:'kue',x:590,y:140,vis:()=>S.sn},{k:'kado',x:440,y:448,vis:()=>S.mr},{k:'bintang',x:572,y:462,vis:()=>S.mr}];
const cam={x:0,y:0};let T=0,mode='title',cut=0,D=null,F=null,cur=null,SHK=0,RV={sn:0,mr:0};
const K={u:0,d:0,l:0,r:0},PT=[];

/* ---------- audio (Web Audio chiptune) ---------- */
let ac,mg,muted=false;
const mtof=m=>440*2**((m-69)/12);
function tone(f,t,d,ty,v){const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.05)}
function initAudio(){
  if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  mg=ac.createGain();mg.gain.value=muted?0:.5;mg.connect(ac.destination);
  const MEL=[76,0,79,0,84,0,79,0,74,0,71,0,74,0,67,0,72,0,76,0,81,0,76,0,77,0,72,0,69,0,0,0],RT=[48,43,45,41],AR=[0,7,12,7,0,7,12,7];
  let st=0,nt=ac.currentTime+.2;
  setInterval(()=>{while(nt<ac.currentTime+.5){const i=st%32;
    if(MEL[i])tone(mtof(MEL[i]),nt,.45,'square',.035);
    tone(mtof(RT[i>>3]+AR[i&7]+12),nt,.3,'triangle',.06);
    st++;nt+=.32}},120)}
function sfx(k){if(!ac||muted)return;const t=ac.currentTime;
  if(k==='step')tone(rnd(150,190),t,.05,'square',.04);
  else if(k==='talk')tone(rnd(380,520),t,.04,'square',.04);
  else if(k==='good')[659,784,988].forEach((f,i)=>tone(f,t+i*.08,.18,'square',.07));
  else if(k==='win')[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,t+i*.1,.3,'triangle',.12));
  else if(k==='boom')tone(rnd(90,160),t,.35,'sawtooth',.06)}
$('mute').onclick=()=>{muted=!muted;if(mg)mg.gain.value=muted?0:.5;$('mute').textContent=muted?'🔇':'🔊'};

/* ---------- UI: toast, HUD, dialog ---------- */
let tmo;function toast(m){const e=$('toast');e.textContent=m;e.style.display='block';clearTimeout(tmo);tmo=setTimeout(()=>e.style.display='none',2200)}
function hud(){
  const n=Object.keys(S.items).length,ck=v=>v?'☑':'☐';
  let h='<b>✦ Misi</b><br>'+ck(S.rose&&S.kit>=3)+' Siram mawar &middot; Culik kucing-kucing '+S.kit+'/3';
  if(S.q1)h+='<br>'+ck(S.q2)+' Cari item '+n+'/4 (Snoopy &amp; Maruko)';
  if(S.q2)h+='<br>'+ck(S.lit)+' Teka-teki mercusuar '+S.quiz+'/'+CFG.quiz.length;
  if(S.lit)h+='<br>☐ Pergi ke Planet Pesta ✦';
  $('hud').innerHTML=h+'<br><small>WASD/Panah jalan &middot; Spasi aksi</small>'}
const LN=(s,def)=>{const k=s.indexOf('|');return k>0?[s.slice(0,k),s.slice(k+1)]:[def,s]};
function bump(){const e=$('dlg');e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
function say(n,ls,cb){D={n,ls:ls.slice(),i:0,p:0,cb,q:null};$('ch').innerHTML='';$('dlg').style.display='block';sfx('talk');bump()}
function adv(){
  if(!D||D.q)return;const t=LN(D.ls[D.i],D.n)[1];
  if(D.p<t.length){D.p=t.length;return}
  D.i++;D.p=0;
  if(D.i>=D.ls.length){const cb=D.cb;D=null;$('dlg').style.display='none';if(cb)cb();hud()}else{sfx('talk');bump()}}
function ask(n,q,cb){
  D={n,ls:[q.q],i:0,p:0,cb,q};$('dlg').style.display='block';const c=$('ch');c.innerHTML='';
  q.o.forEach((o,i)=>{const b=document.createElement('button');b.textContent=(i+1)+'. '+o;b.onclick=()=>pick(i);c.appendChild(b)})}
function pick(i){
  if(!D||!D.q)return;const q=D.q,cb=D.cb;
  if(i===q.a){D.q=null;D.ls=CFG.maruko.right;D.i=0;D.p=0;D.cb=()=>cb&&cb();$('ch').innerHTML='';sfx('good')}
  else{$('dt').textContent=CFG.maruko.wrong;D.p=999;$('ch').children[i].style.opacity=.35;sfx('talk')}}

/* ---------- quest ---------- */
function checkQ1(){if(S.rose&&S.kit>=3&&!S.q1){S.q1=1;sfx('win');say('Defita',CFG.defita.q1Done,()=>{S.bo[1]=1;sfx('good')})}}
function itemsCheck(){if(Object.keys(S.items).length>=4&&!S.q2){S.q2=1;sfx('win');say('Defita',CFG.defita.q2Done)}hud()}
function rose(){
  if(!S.rose)say('Defita',CFG.defita.waterRose,()=>{S.rose=1;for(let i=0;i<30;i++)spawn(200+rnd(-8,8),215,rnd(-12,12),rnd(10,50),1.2,'#8fd8ff',60);sfx('good');toast('Mawar tersiram ♥');checkQ1()});
  else say('Defita',CFG.defita.roseDone)}
function catAct(c){
  if(c.kit){for(let i=0;i<10;i++)spawn(c.x,c.y-12,rnd(-25,25),rnd(-45,-15),1,'#ff7eb6',40);c.col=1;FOL.push(c);S.kit++;sfx('good');toast(['Mew! Kru kucing +1 ('+S.kit+'/3)','Dia langsung ikut tanpa tanya-tanya ('+S.kit+'/3)','Kucing terakhir! Parade kecil siap ('+S.kit+'/3)'][S.kit-1]);hud();checkQ1();return}
  const L=CFG.cats[c.id];say(c.nm,[L[c.n++%L.length]])}
function snoopy(){
  if(!S.sn)say('Snoopy',CFG.snoopy.intro,()=>{S.sn=1;S.items.lilin=1;toast('Dapat: '+CFG.items.lilin);sfx('good');itemsCheck()});
  else say('Snoopy',CFG.snoopy.again)}
function marukoAct(){
  if(!S.mr)say('Maruko',CFG.maruko.intro,()=>{S.mr=1;toast('Ada yang berkilau di taman ini!');sfx('good')});
  else if(!S.q2)say('Maruko',CFG.maruko.hint);
  else if(!S.lit)say('Maruko',CFG.maruko.quizStart,nextQ);
  else say('Maruko',CFG.maruko.again)}
function nextQ(){
  if(S.quiz>=CFG.quiz.length){S.lit=1;S.bo[2]=1;sfx('win');for(let i=0;i<40;i++)spawn(585,372,rnd(-50,50),rnd(-70,-10),1.6,'#ffe27a',30);hud();say('Maruko',CFG.maruko.lit,()=>say('Defita',CFG.defita.lit));return}
  ask('Maruko',CFG.quiz[S.quiz],()=>{S.quiz++;hud();nextQ()})}
function reveal(w){const sn=w==='sn',x=sn?540:495,y=sn?88:380;RV[w]=T;cut=1;SHK=.35;sfx('boom');sfx('good');for(let i=0;i<36;i++){const a=i/36*6.28,s=rnd(30,80);spawn(x,y,Math.cos(a)*s,Math.sin(a)*s-20,1.2,['#ffd98a','#ff7eb6','#8fd8ff','#fff'][i%4],60)}setTimeout(()=>{cut=0;if(sn)say('Snoopy',CFG.snoopy.pop,snoopy);else say('Maruko',CFG.maruko.pop,marukoAct)},900)}
function take(i){i.got=1;S.items[i.k]=1;toast('Dapat: '+CFG.items[i.k]);sfx('good');itemsCheck()}
function targets(){
  const a=[{x:200,y:240,do:rose},{x:585,y:420,do:()=>say('Defita',S.lit?CFG.defita.lightOn:CFG.defita.lightOff)}];
  if(RV.sn)a.push({x:540,y:104,do:snoopy,r:46});if(RV.mr)a.push({x:495,y:395,do:marukoAct});CT.forEach(c=>{if(!(c.kit&&c.col))a.push({x:c.x,y:c.y,do:()=>catAct(c)})});
  ITEMS.forEach(i=>{if(!i.got&&i.vis())a.push({x:i.x,y:i.y,do:()=>take(i)})});return a}
function act(){
  if(mode!=='play')return;if(D){adv();return}
  if(cut)return;if(cur){sfx('talk');cur.do()}}

/* ---------- partikel ---------- */
function spawn(x,y,vx,vy,l,c,g){PT.push({x,y,vx,vy,l,m:l,c,g:g||0})}
function burst(x,y){const c=['#ffd98a','#ff7eb6','#8fd8ff','#c9a0ff','#fff'][Math.random()*5|0];for(let i=0;i<30;i++){const a=i/30*6.28,s=rnd(35,85);spawn(x,y,Math.cos(a)*s,Math.sin(a)*s,1.3,c,50)}sfx('boom')}

/* ---------- finale ---------- */
function finale(){
  S.fin=1;cut=1;sfx('win');const C={x:P.x,y:P.y};
  F={t:0,fw:0,l:0,C,ch:[]};
  const all=CT.map(c=>({o:c})).concat([{k:'sn'},{k:'mr'}]);
  all.forEach((h,i)=>{const a=i/all.length*6.28+.4,sa=rnd(0,6.28);h.tx=C.x+Math.cos(a)*62;h.ty=C.y+Math.sin(a)*30+4;h.sx=C.x+Math.cos(sa)*170;h.sy=C.y+Math.sin(sa)*80;F.ch.push(h)});
  say('Defita',CFG.defita.party)}

/* ---------- update ---------- */
function upd(dt){
  T+=dt;SHK=Math.max(0,SHK-dt);
  for(const k of [1,2])BV[k]=Math.max(0,Math.min(1,BV[k]+(S.bo[k]?1:-1)*dt*.5));
  PA=Math.max(0,Math.min(1,PA+(S.lit?1:-1)*dt*.5));
  if(D&&!D.q){const t=LN(D.ls[D.i],D.n)[1];D.p=Math.min(t.length,D.p+dt*48);$('dn').textContent=LN(D.ls[D.i],D.n)[0];$('dt').textContent=t.slice(0,D.p|0)}
  else if(D&&D.q){$('dn').textContent=D.n;if(D.p!==999)$('dt').textContent=D.ls[0]}
  if(!D&&!cut){
    let dx=K.r-K.l,dy=K.d-K.u;
    if(dx||dy){const m=Math.hypot(dx,dy);dx/=m;dy/=m;const s=72*dt;
      if(walk(P.x+dx*s,P.y))P.x+=dx*s;if(walk(P.x,P.y+dy*s*.85))P.y+=dy*s*.85;
      if(dx&&Math.abs(dx)>=Math.abs(dy)){P.dir='s';P.fl=dx<0}else P.dir=dy<0?'u':'d';
      P.t+=dt;P.mv=1;P.st=(P.st||0)+dt;if(P.st>.26){P.st=0;sfx('step')}
      TRL.unshift({x:P.x,y:P.y});if(TRL.length>70)TRL.pop()}else P.mv=0;
    if(S.lit&&!S.fin&&((P.x-860)/50)**2+((P.y-268)/28)**2<1)finale();if(!RV.sn&&Math.hypot(P.x-540,(P.y-118)*1.2)<75)reveal('sn');if(!RV.mr&&Math.hypot(P.x-495,(P.y-395)*1.2)<75)reveal('mr')}
  // kucing
  if(!F)CT.forEach(c=>{
    if(c.col){const j=FOL.indexOf(c),tg=TRL[Math.min(TRL.length-1,(j+1)*12)]||P,k=1-Math.exp(-6*dt),ox=tg.x-c.x,oy=tg.y-c.y;c.mv=Math.abs(ox)+Math.abs(oy)>3;if(c.mv)c.fl=ox<0;c.x+=ox*k;c.y+=oy*k;return}
    if(!c.sp)return;if(c.w>0){c.w-=dt;c.mv=0;return}
    const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);
    if(d<2){c.w=rnd(1,4);const nx=c.hx+rnd(-45,45),ny=c.hy+rnd(-28,28);if(walk(nx,ny)){c.tx=nx;c.ty=ny}c.mv=0;return}
    const nx=c.x+dx/d*c.sp*dt,ny=c.y+dy/d*c.sp*dt;if(walk(nx,ny)){c.x=nx;c.y=ny;c.mv=1;c.fl=dx<0}else{c.tx=c.x;c.ty=c.y}});
  // finale
  if(F){F.t+=dt;const e=Math.min(1,F.t/2.4),ee=1-(1-e)**3;
    F.ch.forEach(h=>{if(h.k){h.x=h.tx;h.y=h.ty;h.a=F.t>3.2?Math.min(1,(F.t-3.2)*4):0;if(h.a>0&&!h.pp){h.pp=1;SHK=.3;burst(h.x,h.y-16)}return}h.x=h.sx+(h.tx-h.sx)*ee;h.y=h.sy+(h.ty-h.sy)*ee;h.a=Math.min(1,F.t*1.2);if(h.o){h.o.x=h.x;h.o.y=h.y;h.o.mv=e<1;h.o.fl=h.tx<h.sx;h.o.al=h.a}});
    if(F.t>2.2&&(F.fw-=dt)<0){F.fw=.45;burst(F.C.x+rnd(-130,130),F.C.y+rnd(-140,-60))}
    if(F.t>2.4)for(let i=0;i<2;i++)spawn(cam.x+rnd(0,W),cam.y-4,rnd(-6,6),rnd(50,90),4,Math.random()<.5?'#ffd98a':'#fff',0);
    if(F.t>8.5&&!F.l&&!D){F.l=1;showLetter()}}
  // sparkle jembatan
  BR.forEach(b=>{if(BV[b.k]>.9&&Math.random()<dt*4){const t=Math.random();spawn(b.a[0]+(b.b[0]-b.a[0])*t,b.a[1]+(b.b[1]-b.a[1])*t,rnd(-3,3),rnd(-14,-5),1.2,'#ffe9a8',0)}});
  if(Math.random()<dt*6)PL.forEach(p=>{if(Math.random()<.4)spawn(p.x+rnd(-p.rx,p.rx)*.8,p.y+rnd(-p.ry,p.ry)*.6,rnd(-2,2),rnd(-10,-4),1.6,'#ffe9a8',0)});
  for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.l-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l<=0)PT.splice(i,1)}
  // interaksi terdekat
  cur=null;if(!D&&!cut){let best=34;targets().forEach(t=>{const d=Math.hypot(t.x-P.x,(t.y-P.y)*1.2);if(d<(t.r||best)&&d<best+((t.r||0)?t.r:0)){best=Math.min(best,d);cur=t}})}
  const tx=(F?F.C.x:P.x)-W/2,ty=(F?F.C.y:P.y)-H/2+10,k=1-Math.exp(-5*dt);
  cam.x+=(Math.max(-20,Math.min(WW-W+20,tx))-cam.x)*k;cam.y+=(Math.max(-20,Math.min(WH-H+20,ty))-cam.y)*k}

/* ---------- render ---------- */
const SKY=(()=>{const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c0626');g.addColorStop(.6,'#2a1456');g.addColorStop(1,'#4a2060');return g})();
const STARS=Array.from({length:150},(_,i)=>({x:rnd(0,W),y:rnd(0,H),f:[.04,.1,.2][i%3],s:i%3?1:2,p:rnd(0,6),sp:rnd(1,3),c:i%4?'#fff':'#ffd98a'}));
const VG=(()=>{const g=cx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,W*.6);g.addColorStop(0,'rgba(10,4,30,0)');g.addColorStop(1,'rgba(10,4,30,.5)');return g})();
function ds(c,x,y,sc,fl,al){const w=c.width*sc,h=c.height*sc;cx.save();if(al!=null&&al<1)cx.globalAlpha=al;cx.translate(Math.round(x),Math.round(y-h+2));if(fl)cx.scale(-1,1);cx.drawImage(c,-w/2,0,w,h);cx.restore()}
function sh(x,y,r){cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(x,y,r,r*.35,0,0,7);cx.fill()}
function spk(){if(!D||D.q)return null;const l=LN(D.ls[D.i],D.n);return l[1].length>D.p?l[0]:null}
const hp=n=>n&&spk()===n?Math.abs(Math.sin(T*14))*3:0;
function sur(x,y,t0){const a=T-t0;if(a>=0&&a<1.6){cx.fillStyle='#ffd98a';cx.font='bold 10px monospace';cx.textAlign='center';cx.fillText('POOF!',x|0,(y-Math.min(a*30,12))|0)}}
function emote(){if(!D||D.q)return;const l=LN(D.ls[D.i],D.n),n=l[0];let p=n==='Defita'?{x:P.x,y:P.y-34}:n==='Snoopy'?{x:540,y:52}:n==='Woodstock'?{x:588,y:100}:n==='Maruko'?{x:495,y:358}:null;if(!p){const c=CT.find(c=>c.nm===n);if(c)p={x:c.x,y:c.y-32*c.sc}}if(!p)return;const t=l[1],s=/\?/.test(t)?'?':/!/.test(t)?'!':['♪','♥','✦'][D.i%3],y=p.y-Math.abs(Math.sin(T*5))*3|0;cx.fillStyle='#fff';cx.fillRect(p.x-8|0,y-12,16,13);cx.fillRect(p.x-2|0,y+1,4,3);cx.fillStyle='#e8557f';cx.font='bold 11px monospace';cx.textAlign='center';cx.fillText(s,p.x|0,y-2)}
function hat(x,y,c){cx.fillStyle=c;cx.beginPath();cx.moveTo(x-5,y);cx.lineTo(x+5,y);cx.lineTo(x,y-11);cx.fill();cx.fillStyle='#fff';cx.fillRect(x-1,y-13,3,3)}
function glow(x,y,r,c,a){for(let i=3;i>0;i--){cx.globalAlpha=a/i/2;cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r*i/3,0,7);cx.fill()}cx.globalAlpha=1}
function render(){
  cx.fillStyle=SKY;cx.fillRect(0,0,W,H);
  STARS.forEach(s=>{const x=((s.x-cam.x*s.f)%W+W)%W,y=((s.y-cam.y*s.f*.5)%H+H)%H;cx.globalAlpha=.35+.65*Math.abs(Math.sin(T*s.sp+s.p));cx.fillStyle=s.c;cx.fillRect(x|0,y|0,s.s,s.s)});cx.globalAlpha=1;
  const fx=330-cam.x*.1,fy=62-cam.y*.06;cx.fillStyle='#3a2470';cx.beginPath();cx.arc(fx,fy,26,0,7);cx.fill();cx.fillStyle='#5a3a9a';cx.beginPath();cx.arc(fx-7,fy-7,10,0,7);cx.fill();
  cx.strokeStyle='#ffd98a';cx.globalAlpha=.5;cx.lineWidth=2;cx.beginPath();cx.ellipse(fx,fy,42,9,-.3,0,7);cx.stroke();cx.globalAlpha=1;
  cx.save();cx.translate(-Math.round(cam.x)+(SHK>0?rnd(-2,2)|0:0),-Math.round(cam.y)+(SHK>0?rnd(-2,2)|0:0));
  cx.drawImage(LAND,0,0);
  // jembatan bintang
  BR.forEach(b=>{const v=BV[b.k];if(v<=0)return;const L=Math.hypot(b.b[0]-b.a[0],b.b[1]-b.a[1]),n=Math.floor(L/7);
    for(let i=0;i<=n*v;i++){const t=i/n,x=b.a[0]+(b.b[0]-b.a[0])*t,y=b.a[1]+(b.b[1]-b.a[1])*t;
      cx.fillStyle='rgba(0,0,0,.25)';cx.fillRect(x-4|0,y+5|0,9,3);
      cx.globalAlpha=.6+.4*Math.sin(T*3+i);cx.fillStyle=i%2?'#ffe9a8':'#cdb8ff';cx.fillRect(x-4|0,y-2|0,9,5);
      cx.fillStyle='#fff';cx.fillRect(x-9|0,y-4|0,2,2);cx.fillRect(x+8|0,y-4|0,2,2)}cx.globalAlpha=1});
  // objek y-sorted
  const Q=[],pa=.35+.65*PA;
  TR.forEach(([x,y])=>Q.push([y,()=>{sh(x,y,11);ds(treeS,x,y+2,1,0)}]));
  Q.push([240,()=>{sh(200,240,11);ds(roseS,200,243,1,0);if(S.rose)glow(200,230,22+Math.sin(T*3)*2,'#ff9ab0',.8)}]);
  Q.push([104,()=>{sh(540,100,24);const a=T-RV.sn,pb=RV.sn&&a<.9?Math.abs(Math.sin(a*7))*14*Math.exp(-a*2.2):0;ds(DOG[RV.sn&&!F?1:0],540,102-pb-hp('Snoopy'),1,0);if(RV.sn){const hy=Math.abs(Math.sin(T*4))*(S.sn?3:1);ds(wood,588,120-hy-hp('Woodstock'),1,0);sur(540,38,RV.sn)}}]);
  if(!F&&RV.mr)Q.push([395,()=>{const a=T-RV.mr,fy=a<.6?-110*(1-(a/.6)**2):0,bn=a>=.6&&a<.9?-Math.abs(Math.sin((a-.6)*10))*5:0;sh(495,395,9*(a<.6?.5+a:1));ds(MRK,495,397+fy+bn-hp('Maruko'),1,0);sur(495,352,RV.mr)}]);
  Q.push([420,()=>{sh(585,420,12);ds(LH[S.lit?1:0],585,422,1,0);if(S.lit)glow(585,383,26,'#ffe27a',.9)}]);
  Q.push([236,()=>{cx.globalAlpha=pa;[[790,'#ff7eb6'],[930,'#6ac4ff']].forEach(([x,c])=>{cx.fillStyle='#8a5a3a';cx.fillRect(x,198,2,40);cx.fillStyle=c;cx.beginPath();cx.arc(x+1,190+Math.sin(T*2+x)*2,8,0,7);cx.fill()});
    cx.strokeStyle='#ffd98a';cx.beginPath();cx.moveTo(791,200);cx.quadraticCurveTo(860,226,931,200);cx.stroke();
    for(let i=1;i<9;i++){const t=i/9,x=791+140*t,y=200+(1-(2*t-1)**2)*13;cx.fillStyle=['#ff7eb6','#ffd98a','#6ac4ff','#c9a0ff'][i%4];cx.fillRect(x|0,y|0,5,6)}cx.globalAlpha=1}]);
  Q.push([305,()=>{cx.globalAlpha=pa;cx.fillStyle='#8a5a3a';cx.fillRect(834,292,52,10);cx.fillStyle='#5a3a24';cx.fillRect(837,302,3,8);cx.fillRect(880,302,3,8);
    cx.fillStyle='#f7c9a0';cx.fillRect(850,280,20,12);cx.fillStyle='#fff';cx.fillRect(850,278,20,5);cx.fillStyle='#ff7eb6';cx.fillRect(850,284,20,2);cx.fillStyle='#ffd23f';cx.fillRect(859,271,2,7);
    if(F||S.lit)glow(860,268,8+Math.sin(T*9),'#ffb347',.9);cx.globalAlpha=1}]);
  ITEMS.forEach(i=>{if(i.got||!i.vis())return;Q.push([i.y,()=>{const b=Math.sin(T*3+i.x)*3;sh(i.x,i.y,6);glow(i.x,i.y-10-b,15,'#fff2a8',.9);ds(IS[i.k],i.x,i.y-b,1,0)}])});
  CT.forEach(c=>Q.push([c.y,()=>{const s=SPC[c.id][(T*2|0)%2],bob=c.mv?Math.abs(Math.sin(T*10))*2:0;sh(c.x,c.y,8*c.sc);ds(s,c.x,c.y-bob-hp(c.nm),c.sc,c.fl,c.al);if(F&&F.t>2.6)hat(c.x,c.y-27*c.sc-bob,'#ff7eb6')}]));
  if(F)F.ch.forEach(h=>{if(h.k)Q.push([h.y,()=>{if(h.a>0)sh(h.x,h.y,8);ds(h.k==='sn'?SNS:MRK,h.x,h.y-Math.abs(Math.sin(T*6))*(F.t>2.6?3:0),1,0,h.a);if(F.t>3.4)hat(h.x,h.y-30,h.k==='sn'?'#6ac4ff':'#ffd98a');if(F.t>3.2&&F.t<6)sur(h.x,h.y-36,T-(F.t-3.2))}])});
  Q.push([P.y,()=>{sh(P.x,P.y,9);const f=P.mv?(P.t*8|0)%2:0;ds(SP[P.dir][f],P.x,P.y-(P.mv&&f?1:0)-hp('Defita'),1,P.dir==='s'&&P.fl);if(F&&F.t>2.6)hat(P.x,P.y-31,'#ffd23f')}]);
  Q.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
  if(S.lit){const a=T*.8;cx.fillStyle='rgba(255,240,170,.1)';cx.beginPath();cx.moveTo(585,383);cx.lineTo(585+Math.cos(a-.12)*170,383+Math.sin(a-.12)*80);cx.lineTo(585+Math.cos(a+.12)*170,383+Math.sin(a+.12)*80);cx.fill()}
  if(cur){cx.fillStyle='#ffd98a';cx.fillRect(Math.round(cur.x)-5,Math.round(cur.y)-46+Math.sin(T*6)*2|0,10,12);cx.fillStyle='#1a1040';cx.font='bold 11px monospace';cx.textAlign='center';cx.fillText('!',Math.round(cur.x),Math.round(cur.y)-36+Math.sin(T*6)*2|0)}
  PT.forEach(p=>{cx.globalAlpha=Math.min(1,p.l/p.m*1.5);cx.fillStyle=p.c;cx.fillRect(p.x|0,p.y|0,2,2)});cx.globalAlpha=1;
  emote();cx.restore();cx.fillStyle=VG;cx.fillRect(0,0,W,H)}

/* ---------- surat akhir ---------- */
function showLetter(){
  const L=CFG.letter;$('book').innerHTML='<h2>'+L.to+'</h2>'+L.paras.map((p,i)=>'<p style="animation-delay:'+(.4+i*1.6)+'s">'+p+'</p>').join('')+'<p style="animation-delay:'+(.6+L.paras.length*1.6)+'s;text-align:right;color:#ffd98a;font-style:italic">'+L.sign+'</p>';
  $('letter').style.display='flex'}
$('again').onclick=()=>location.reload();
$('close').onclick=()=>{$('letter').style.display='none';cut=0};

/* ---------- input ---------- */
const KM={arrowup:'u',w:'u',arrowdown:'d',s:'d',arrowleft:'l',a:'l',arrowright:'r',d:'r'};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(KM[k]){K[KM[k]]=1;e.preventDefault()}
  if(k===' '||k==='enter'||k==='e'){e.preventDefault();if(!e.repeat)act()}
  if(D&&D.q&&'123'.includes(k)&&k)pick(+k-1)});
addEventListener('keyup',e=>{const k=KM[e.key.toLowerCase()];if(k)K[k]=0});
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();K[k]=1});['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,()=>K[k]=0))});
$('ab').addEventListener('pointerdown',e=>{e.preventDefault();act()});
$('dlg').addEventListener('pointerdown',()=>adv());
addEventListener('blur',()=>{K.u=K.d=K.l=K.r=0});

/* ---------- layar judul & loop ---------- */
$('tt').textContent=CFG.title;$('ts').textContent=CFG.subtitle;$('go').textContent=CFG.startBtn;
const tg=$('tc').getContext('2d'),TS=Array.from({length:60},()=>[rnd(0,240),rnd(0,150),rnd(0,6)]);
function titleDraw(){
  if(mode!=='title')return;const t=performance.now()/1000;
  tg.fillStyle='#0f0830';tg.fillRect(0,0,240,150);
  TS.forEach(s=>{tg.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+s[2]));tg.fillStyle='#ffe9a8';tg.fillRect(s[0],s[1],1,1)});tg.globalAlpha=1;
  tg.fillStyle='#1c1238';tg.beginPath();tg.moveTo(40,112);tg.quadraticCurveTo(120,175,200,112);tg.fill();
  tg.fillStyle='#33236a';tg.fillRect(40,112,160,10);tg.beginPath();tg.ellipse(120,122,80,22,0,0,7);tg.fill();
  tg.fillStyle='#2f6b68';tg.beginPath();tg.ellipse(120,112,80,22,0,0,7);tg.fill();tg.fillStyle='#3f8a7e';tg.beginPath();tg.ellipse(120,110,74,18,0,0,7);tg.fill();
  tg.imageSmoothingEnabled=false;
  tg.drawImage(roseS,48,82,24,32);
  tg.drawImage(SPC.chimank[(t*2|0)%2],150,86,32,32);tg.drawImage(SPC.kebin[(t*2|0)%2],168,92,32,32);
  tg.drawImage(SP.d[0],86,52+Math.sin(t*2)*1.5,64,64);
  requestAnimationFrame(titleDraw)}
titleDraw();
$('go').onclick=()=>{initAudio();mode='play';$('title').style.display='none';['hud','mute'].forEach(i=>$(i).style.display='block');hud();say('Defita',CFG.defita.start)};
let last=performance.now();
(function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;if(mode==='play')upd(dt);render();requestAnimationFrame(loop)})(last);
