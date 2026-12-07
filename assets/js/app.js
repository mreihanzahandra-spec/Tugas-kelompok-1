
const $=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const off=(n,t)=>{const x=new Date();x.setDate(x.getDate()+n);return iso(x)+'T'+t};
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const P={ig:['Instagram','#BE185D','#FCE7F3'],tt:['TikTok','#fff','#1F2937'],fb:['Facebook','#fff','#1E3A8A'],wa:['WhatsApp Status','#fff','#16A34A']};
const ACC={ig:'@kopinusantara.id',tt:'@kopinusantara',fb:'Kopi Nusantara',wa:'0812-0000-0000'},AB={ig:'IG',tt:'TT',fb:'FB',wa:'WA'};
const ST={draft:['Draft','#475569','#F1F5F9'],review:['Menunggu Review','#D97706','#FEF3C7'],ok:['Disetujui','#16A34A','#DCFCE7'],no:['Tidak Disetujui','#DC2626','#FEE2E2']};
const CAT={Edukasi:'#2563EB',Promosi:'#D97706',Hiburan:'#9333EA',Testimoni:'#16A34A','Behind The Scene':'#0EA5E9'};
const TY={foto:'Foto Tunggal',video:'Video',carousel:'Carousel'};
const USERS=[{email:'admin@umkm.id',pw:'admin123',name:'Pemilik UMKM',role:'admin'},{email:'rina@umkm.id',pw:'kreator123',name:'Rina',role:'creator'}];
const pill=(t,f,b)=>`<span class="pill" style="color:${f};background:${b}">${t}</span>`,plat=k=>pill(...P[k]),stat=k=>pill(...ST[k]),cpill=c=>pill(c,'#fff',CAT[c]);
const seed=()=>[
 {id:1,title:'Promo Kopi Susu Gula Aren',plat:'ig',cat:'Promosi',type:'foto',owner:'Rina',caption:'Beli 2 gratis 1 khusus hari ini!',tags:'#kopi #promo',status:'ok',date:off(0,'19:00'),note:'',created:off(-6,'').slice(0,10)},
 {id:2,title:'Tips Menyeduh V60 di Rumah',plat:'tt',cat:'Edukasi',type:'video',owner:'Rina',caption:'3 langkah seduh V60 yang benar.',tags:'#v60 #tips',status:'ok',date:off(1,'12:00'),note:'',created:off(-5,'').slice(0,10)},
 {id:3,title:'Testimoni Pelanggan Minggu Ini',plat:'fb',cat:'Testimoni',type:'carousel',owner:'Rina',caption:'Terima kasih sudah jadi langganan!',tags:'#testimoni',status:'review',date:'',note:'',created:off(-2,'').slice(0,10)},
 {id:4,title:'Behind The Scene Roasting',plat:'ig',cat:'Behind The Scene',type:'video',owner:'Rina',caption:'Intip proses roasting biji kopi kami.',tags:'#roasting',status:'draft',date:'',note:'',created:off(-1,'').slice(0,10)},
 {id:5,title:'Menu Baru Akhir Pekan',plat:'wa',cat:'Promosi',type:'foto',owner:'Rina',caption:'Menu baru hadir Sabtu ini, cek varian rasanya, ada harga spesial pembukaan untuk semua pelanggan setia kami.',tags:'',status:'no',date:'',note:'Caption terlalu panjang, persingkat dan tambahkan harga menu.',created:off(-3,'').slice(0,10)},
 {id:6,title:'Kuis Tebak Rasa Kopi',plat:'tt',cat:'Hiburan',type:'video',owner:'Rina',caption:'Bisa tebak rasanya? Komen di bawah!',tags:'#kuis',status:'ok',date:off(3,'18:30'),note:'',created:off(-4,'').slice(0,10)}];
let DB=store('umkm_db')||seed(),RD=store('umkm_read')||[],TMP=[],CUR=null,FILES={},URLS=new WeakMap;
const save=()=>store('umkm_db',DB),u=f=>URLS.get(f)||(URLS.set(f,URL.createObjectURL(f)),URLS.get(f));
let U=null;try{U=JSON.parse(sessionStorage.getItem('u')||localStorage.getItem('umkm_u')||'null')}catch(e){}
const isA=()=>U.role=='admin';
function toast(m,ok=true){const d=document.createElement('div');d.className='t';d.style.background=ok?'#16A34A':'#DC2626';d.textContent=m;$('#toast').append(d);setTimeout(()=>d.remove(),3000)}
const modal=h=>$('#modal').innerHTML=`<div class="ov"><div class="card">${h}</div></div>`,closeM=()=>$('#modal').innerHTML='';
function confirmDel(fn){modal(`<h2>Hapus data</h2><p>Apakah Anda yakin ingin menghapus data ini?</p><div class="row" style="justify-content:flex-end"><button class="btn" onclick="closeM()">Batal</button><button class="btn d" id="cy">Hapus</button></div>`);$('#cy').onclick=()=>{closeM();fn()}}
function copyCap(id,dl){const c=DB.find(x=>x.id==id);navigator.clipboard.writeText(c.caption+'\n\n'+c.tags).then(()=>toast('Caption disalin')).catch(()=>toast('Gagal menyalin caption',false));
 if(dl){const f=FILES[id]||[];if(!f.length)toast('Aset belum tersedia di sesi ini',false);f.forEach(x=>{const a=document.createElement('a');a.href=u(x);a.download=x.name;a.click()})}}
const empty=(m,cta)=>`<div class="empty"><div style="font-size:32px;color:var(--p)">&#9633;</div><p>${m}</p>${cta?`<a class="btn p" href="#form/new">+ Buat Konten Pertama</a>`:''}</div>`;

/* ---------- Auth ---------- */
function login(err){$('#app').innerHTML=`<div style="flex:1;display:grid;place-items:center;background:var(--pl);padding:16px"><form class="card" style="width:420px;max-width:100%" onsubmit="return doLogin(event)">
<h2 style="color:var(--p)">KontenUMKM</h2><h1>Masuk ke sistem</h1>${err?'<div style="background:#FEE2E2;color:#DC2626;padding:10px 12px;border-radius:8px">Email atau password salah.</div>':''}
<label>Email / Username</label><input id="lu" required><label>Password</label><div style="position:relative"><input id="lp" type="password" required><button type="button" class="btn s" style="position:absolute;right:4px;top:4px;border:0" onclick="const i=$('#lp');i.type=i.type=='password'?'text':'password'">Lihat</button></div>
<label style="font-weight:400;display:flex;gap:6px;align-items:center"><input type="checkbox" id="lr" style="width:auto;height:auto">Ingat saya</label>
<button class="btn p" style="width:100%;margin-top:12px">Masuk</button><p style="font-size:12px"><a href="landing.html">&larr; Kembali ke beranda</a></p><p class="mu" style="font-size:12px">Demo: admin@umkm.id / admin123 &nbsp;|&nbsp; rina@umkm.id / kreator123</p></form></div>`}
function doLogin(e){e.preventDefault();const x=USERS.find(a=>a.email==$('#lu').value.trim()&&a.pw==$('#lp').value);if(!x){login(true);return false}
 U=x;(($('#lr').checked)?localStorage:sessionStorage).setItem($('#lr').checked?'umkm_u':'u',JSON.stringify(x));location.hash='dashboard';render();return false}
function logout(){sessionStorage.removeItem('u');localStorage.removeItem('umkm_u');U=null;location.hash='';render()}

/* ---------- Notifikasi ---------- */
function notifs(){const t0=off(0,'').slice(0,10),t1=off(1,'').slice(0,10),n=[],G1='Pengingat jadwal tayang',G2='Pembaruan status review';
 DB.filter(c=>c.status=='ok'&&c.date&&[t0,t1].includes(c.date.slice(0,10))).forEach(c=>n.push({id:'j'+c.id+c.date.slice(0,10),g:G1,t:`${c.title} - ${c.date.slice(0,10)==t0?'Hari ini':'Besok'} ${c.date.slice(11)}`,h:'#kalender'}));
 if(isA())DB.filter(c=>c.status=='review').forEach(c=>n.push({id:'r'+c.id,g:G2,t:`Konten baru diajukan: ${c.title}`,h:'#review/'+c.id}));
 else DB.filter(c=>c.owner==U.name&&(c.status=='ok'||c.status=='no')).forEach(c=>n.push({id:'s'+c.id+c.status,g:G2,t:`${c.title}: ${ST[c.status][0]}`,h:c.status=='no'?'#form/'+c.id:'#konten'}));
 return n}
function bell(){const d=$('#dd');if(d.innerHTML)return d.innerHTML='';const n=notifs();
 d.innerHTML=`<div class="card" style="position:absolute;right:0;top:44px;width:360px;max-width:90vw;z-index:30">${['Pengingat jadwal tayang','Pembaruan status review'].map(g=>`<h3 style="font-size:13px">${g}</h3>${n.filter(x=>x.g==g).map(x=>`<a href="${x.h}" onclick="rd('${x.id}')" style="display:block;padding:6px 0;text-decoration:none;color:${RD.includes(x.id)?'var(--mu)':'var(--tx)'};font-weight:${RD.includes(x.id)?400:600}">${E(x.t)}</a>`).join('')||'<p class="mu">Tidak ada notifikasi</p>'}`).join('')}</div>`}
function rd(id){if(!RD.includes(id)){RD.push(id);store('umkm_read',RD)}}

/* ---------- Shell & router ---------- */
const NAV=[['dashboard','Dashboard'],['konten','Manajemen Konten'],['review','Antrean Review','a'],['kalender','Kalender Konten'],['laporan','Laporan Rekap']];
const TT={dashboard:'Dashboard',konten:'Manajemen Konten',form:'Form Konten',review:'Peninjauan Konten',kalender:'Kalender Konten',laporan:'Laporan Rekap'};
function shell(pg,body){const on=pg=='form'?'konten':pg,bad=notifs().filter(x=>!RD.includes(x.id)).length;
 return `<aside id="sb"><h3 style="color:var(--p);margin:8px 12px 20px;font-size:18px">KontenUMKM</h3>${NAV.filter(n=>!n[2]||isA()).map(n=>`<a href="#${n[0]}" class="${on==n[0]?'on':''}" onclick="$('#sb').classList.remove('open')">${n[1]}</a>`).join('')}</aside>
 <main><header><button class="btn s mob" onclick="$('#sb').classList.toggle('open')">&#9776;</button><h2 style="margin:0">${TT[pg]||''}</h2><span class="sp"></span>
 <div style="position:relative"><button class="btn s" onclick="bell()" aria-label="Notifikasi"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>${bad?`<span class="pill" style="background:#DC2626;color:#fff">${bad}</span>`:''}</button><div id="dd"></div></div>
 <b>${E(U.name)}</b>${pill(isA()?'Admin':'Content Creator','var(--p)','var(--pl)')}<button class="btn s" onclick="logout()">Keluar</button></header><div class="con">${body}</div></main>`}
function render(){if(!U)return login();const[pg,arg]=(location.hash.slice(1)||'dashboard').split('/');
 if(pg=='review'&&!isA()){location.hash='dashboard';return}
 const F={dashboard,konten,form,review,kalender,laporan,...(window.EXTRA||{})},p=F[pg]?pg:'dashboard';
 $('#app').innerHTML=shell(p,F[p](arg));if(p=='form'){fl();prev()}}
addEventListener('hashchange',()=>{closeM();render()});

/* ---------- Dashboard ---------- */
function dashboard(){const m=isA()?DB:DB.filter(c=>c.owner==U.name),n=s=>m.filter(c=>c.status==s).length,t0=off(0,'').slice(0,10),t1=off(1,'').slice(0,10);
 const kpi=(l,s,st='')=>`<div class="card" style="${st}"><div class="mu" style="font-size:12px;font-weight:600">${l}</div><div style="font-size:28px;font-weight:700">${n(s)}</div></div>`;
 const sj=DB.filter(c=>c.status=='ok'&&c.date&&[t0,t1].includes(c.date.slice(0,10))).sort((a,b)=>a.date<b.date?-1:1),mx=Math.max(1,...Object.keys(P).map(k=>m.filter(c=>c.plat==k).length)),q=isA()?DB.filter(c=>c.status=='review'):m.filter(c=>c.status=='no');
 return `<h1>Ringkasan</h1><div class="grid g4">${kpi('Total Konten Draft','draft')}${kpi('Menunggu Review','review',n('review')?'background:#FEF3C7':'')}${kpi('Konten Disetujui','ok')}${kpi('Tidak Disetujui / Revisi','no')}</div>
 <div class="grid g2"><div class="card"><h3>Jadwal Tayang Hari Ini &amp; Besok</h3>${sj.map(c=>`<div class="row" style="padding:8px 0;border-bottom:1px solid var(--bd)"><div style="flex:1"><b>${E(c.title)}</b><br>${plat(c.plat)} <span class="mu">${c.date.slice(0,10)==t0?'Hari ini':'Besok'} ${c.date.slice(11)}</span></div><button class="btn s" onclick="copyCap(${c.id},1)">Salin Caption &amp; Unduh Aset</button></div>`).join('')||'<p class="mu">Belum ada jadwal tayang.</p>'}</div>
 <div class="card"><h3>Konten per Platform</h3>${Object.keys(P).map(k=>{const c=m.filter(x=>x.plat==k).length;return `<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between">${plat(k)}<b>${c}</b></div><div class="bar"><i style="width:${c/mx*100}%"></i></div></div>`}).join('')}</div></div>
 <div class="card"><h3>${isA()?'Antrean Review Cepat':'Daftar Tugas Revisi'}</h3>${q.map(c=>`<div class="row" style="padding:8px 0;border-bottom:1px solid var(--bd)"><div style="flex:1"><b>${E(c.title)}</b> ${plat(c.plat)}${c.note?`<br><span style="color:#DC2626">${E(c.note)}</span>`:''}</div><a class="btn s" href="#${isA()?'review':'form'}/${c.id}">${isA()?'Tinjau':'Revisi'}</a></div>`).join('')||'<p class="mu">Tidak ada item.</p>'}</div>`}

/* ---------- Manajemen Konten ---------- */
let F={p:'',s:'',c:'',q:''};
function konten(){const o=(a,v)=>a.map(([k,n])=>`<option value="${k}" ${v==k?'selected':''}>${n}</option>`).join('');
 return `<div class="row" style="justify-content:space-between;margin-bottom:16px"><h1 style="margin:0">Daftar Konten</h1><a class="btn p" href="#form/new">+ Buat Konten Baru</a></div>
 <div class="card"><div class="row" style="margin-bottom:12px"><select style="width:auto" onchange="F.p=this.value;kt()"><option value="">Semua Platform</option>${o(Object.entries(P).map(([k,v])=>[k,v[0]]),F.p)}</select>
 <select style="width:auto" onchange="F.s=this.value;kt()"><option value="">Semua Status</option>${o(Object.entries(ST).map(([k,v])=>[k,v[0]]),F.s)}</select>
 <select style="width:auto" onchange="F.c=this.value;kt()"><option value="">Semua Kategori</option>${o(Object.keys(CAT).map(k=>[k,k]),F.c)}</select>
 <input style="width:220px" placeholder="Cari judul..." value="${E(F.q)}" oninput="F.q=this.value;kt()"></div><div class="tw" id="kt">${ktable()}</div></div>`}
const kt=()=>$('#kt').innerHTML=ktable();
function ktable(){const r=DB.filter(c=>(!F.p||c.plat==F.p)&&(!F.s||c.status==F.s)&&(!F.c||c.cat==F.c)&&c.title.toLowerCase().includes(F.q.toLowerCase()));
 if(!r.length)return empty(DB.length?'Tidak ada konten yang cocok dengan filter.':'Belum ada konten yang direncanakan',!DB.length);
 return `<table><tr><th>Aset</th><th>Judul</th><th>Platform</th><th>Kategori</th><th>Jenis</th><th>Penanggung Jawab</th><th>Status</th><th>Aksi</th></tr>${r.map(c=>{const mine=isA()||(c.owner==U.name&&['draft','no'].includes(c.status));
 return `<tr><td><div class="th" style="background:${CAT[c.cat]}22;color:${CAT[c.cat]}">${TY[c.type]}</div></td><td><b>${E(c.title)}</b></td><td>${plat(c.plat)}</td><td>${cpill(c.cat)}</td><td>${TY[c.type]}</td><td>${E(c.owner)}</td><td>${stat(c.status)}</td>
 <td class="row">${isA()&&c.status=='review'?`<a class="btn s" href="#review/${c.id}">Review</a>`:`<a class="btn s" href="#review/${c.id}" ${isA()?'':'hidden'}>Detail</a>`}${mine?`<a class="btn s" href="#form/${c.id}">Edit</a>`:''}${isA()?`<button class="btn s d" onclick="delC(${c.id})">Hapus</button>`:''}</td></tr>`}).join('')}</table>`}
function delC(id){confirmDel(()=>{DB=DB.filter(c=>c.id!=id);save();toast('Konten dihapus');kt()})}

/* ---------- Form Konten ---------- */
const ty=()=>document.querySelector('input[name=f_ty]:checked').value;
function form(id){const c=id&&id!='new'?DB.find(x=>x.id==id):null;if(id&&id!='new'&&!c)return empty('Konten tidak ditemukan.');
 TMP=[];CUR=c?c.id:null;const v=c||Object.assign({plat:'ig',cat:'Promosi',type:'foto',caption:'',tags:'',title:''},window.PRE);window.PRE=null;
 return `${c&&c.status=='no'?`<div style="background:#FEE2E2;color:#DC2626;border:1px solid #FCA5A5;padding:12px 16px;border-radius:8px;margin-bottom:16px"><b>Catatan revisi dari Admin:</b><br>${E(c.note)}</div>`:''}
 <div class="grid two"><div class="card"><label>Judul Konten</label><input id="f_t" value="${E(v.title)}" oninput="prev()">
 <label>Akun Media Sosial</label><select id="f_p" onchange="prev()">${Object.keys(P).map(k=>`<option value="${k}" ${v.plat==k?'selected':''}>${ACC[k]} (${P[k][0]})</option>`).join('')}</select>
 <label>Kategori Konten</label><select id="f_cat">${Object.keys(CAT).map(k=>`<option ${v.cat==k?'selected':''}>${k}</option>`).join('')}</select>
 <label>Jenis Konten</label><div class="row">${Object.entries(TY).map(([k,n])=>`<label style="font-weight:400;display:flex;gap:6px;align-items:center;margin:0"><input type="radio" name="f_ty" value="${k}" style="width:auto;height:auto" ${v.type==k?'checked':''} onchange="TMP=[];fl();prev()">${n}</label>`).join('')}</div>
 <label>Caption <span class="mu" id="cc" style="font-weight:400"></span></label><textarea id="f_c" rows="5" maxlength="2200" oninput="prev()">${E(v.caption)}</textarea>
 <label>Hashtag</label><input id="f_h" value="${E(v.tags)}" placeholder="#kopi #promo" oninput="prev()">
 <label>Aset (Foto JPG/PNG/WEBP maks. 5 MB, Video MP4 maks. 25 MB, Carousel maks. 5 gambar)</label><div class="drop" ondragover="event.preventDefault()" ondrop="event.preventDefault();addF(event.dataTransfer.files)" onclick="$('#f_f').click()">Seret file ke sini atau klik untuk memilih</div>
 <input type="file" id="f_f" multiple hidden onchange="addF(this.files);this.value=''"><div id="fl" class="row" style="margin-top:8px"></div>
 <div class="row" style="margin-top:16px"><button class="btn" onclick="saveC('draft',this)">Simpan sebagai Draft</button><button class="btn p" onclick="saveC('review',this)">Kirim untuk Review</button></div></div>
 <div class="card"><h3>Live Preview</h3><div id="pv"></div></div></div>`}
function addF(fs){const t=ty(),R={foto:[1,5,/^image\/(jpeg|png|webp)$/],video:[1,25,/^video\/mp4$/],carousel:[5,5,/^image\/(jpeg|png|webp)$/]}[t],n=t=='carousel'?TMP.slice():[];
 for(const f of fs){if(!R[2].test(f.type)){toast(`${f.name}: format tidak didukung`,false);continue}if(f.size>R[1]*1048576){toast(`${f.name}: maksimal ${R[1]} MB`,false);continue}if(n.length>=R[0]){toast(`Maksimal ${R[0]} file`,false);break}n.push(f)}
 TMP=n;fl();prev()}
function fl(){$('#fl').innerHTML=TMP.map((f,i)=>`<div style="text-align:center">${f.type.startsWith('video')?`<div class="th">${E(f.name)}</div>`:`<img class="th" src="${u(f)}">`}<div class="row" style="gap:2px;justify-content:center"><button class="btn s" style="padding:0 6px" onclick="mv(${i},-1)">&lsaquo;</button><button class="btn s d" style="padding:0 6px" onclick="TMP.splice(${i},1);fl();prev()">&times;</button><button class="btn s" style="padding:0 6px" onclick="mv(${i},1)">&rsaquo;</button></div></div>`).join('')}
function mv(i,d){const j=i+d;if(j<0||j>=TMP.length)return;[TMP[i],TMP[j]]=[TMP[j],TMP[i]];fl();prev()}
function prev(){const k=$('#f_p').value,f=TMP[0];$('#cc').textContent=$('#f_c').value.length+'/2200';
 $('#pv').innerHTML=`${plat(k)}<div style="background:#F1F5F9;border-radius:8px;margin:10px 0;aspect-ratio:${k=='tt'?'9/16':'1/1'};max-height:320px;display:grid;place-items:center;overflow:hidden" class="mu">${f?(f.type.startsWith('video')?`<video src="${u(f)}" controls style="max-width:100%;max-height:100%"></video>`:`<img src="${u(f)}" style="width:100%;height:100%;object-fit:cover">`):'Pratinjau aset'}</div><b>${E($('#f_t').value)||'Judul konten'}</b><p style="white-space:pre-wrap;margin:4px 0">${E($('#f_c').value)}</p><span style="color:var(--p)">${E($('#f_h').value)}</span>`}
function saveC(s,b){const t=$('#f_t').value.trim(),cp=$('#f_c').value.trim();if(!t||!cp)return toast('Judul dan caption wajib diisi',false);
 b.disabled=true;b.textContent='Memproses...';
 setTimeout(()=>{const old=DB.find(x=>x.id==CUR),id=old?old.id:Date.now(),o={...(old||{owner:U.name,date:'',created:iso(new Date())}),id,title:t,plat:$('#f_p').value,cat:$('#f_cat').value,type:ty(),caption:cp,tags:$('#f_h').value.trim(),status:s,note:s=='review'?'':(old?old.note:'')};
  if(TMP.length)FILES[id]=TMP.slice();old?Object.assign(old,o):DB.unshift(o);save();toast(s=='review'?'Konten dikirim untuk review':'Draft tersimpan');location.hash='konten'},600)}

/* ---------- Review (Admin) ---------- */
function review(id){if(!id){const q=DB.filter(c=>c.status=='review');return `<h1>Antrean Review</h1><div class="card">${q.length?q.map(c=>`<div class="row" style="padding:8px 0;border-bottom:1px solid var(--bd)"><div style="flex:1"><b>${E(c.title)}</b> ${plat(c.plat)} ${cpill(c.cat)}</div><a class="btn s p" href="#review/${c.id}">Tinjau</a></div>`).join(''):empty('Tidak ada konten yang menunggu review.')}</div>`}
 const c=DB.find(x=>x.id==id);if(!c)return empty('Konten tidak ditemukan.');const f=(FILES[c.id]||[])[0];
 return `<div class="grid g2"><div class="card"><div style="background:#F1F5F9;border-radius:8px;min-height:280px;display:grid;place-items:center;overflow:hidden" class="mu">${f?(f.type.startsWith('video')?`<video src="${u(f)}" controls style="max-width:100%"></video>`:`<img src="${u(f)}" style="max-width:100%">`):'Aset ('+TY[c.type]+') belum tersedia di sesi ini'}</div></div>
 <div class="card"><h2>${E(c.title)}</h2><p>${stat(c.status)} ${plat(c.plat)} ${cpill(c.cat)}</p><p class="mu">Pembuat: ${E(c.owner)} | Jenis: ${TY[c.type]}</p><label>Caption</label><p style="white-space:pre-wrap;margin:0">${E(c.caption)}</p><label>Hashtag</label><p style="margin:0;color:var(--p)">${E(c.tags)||'-'}</p>
 ${c.status=='review'?`<div class="row" style="margin-top:20px"><button class="btn g" onclick="appr(${c.id})">Setujui Konten</button><button class="btn d" onclick="rej(${c.id})">Tidak Disetujui / Tolak</button></div>`:''}</div></div>`}
function setStatus(id,s,note,date){const c=DB.find(x=>x.id==id);c.status=s;c.note=note||'';if(date)c.date=date;save();toast(s=='ok'?'Konten disetujui':'Konten ditolak, catatan revisi terkirim');location.hash='review';render()}
function appr(id){modal(`<h2>Setujui konten</h2><p>Jadwalkan ke kalender sekarang? (opsional)</p><input type="datetime-local" id="ad"><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" onclick="closeM()">Batal</button><button class="btn g" onclick="doAppr(${id})">Setujui</button></div>`)}
function doAppr(id){const d=$('#ad').value;closeM();setStatus(id,'ok','',d)}
function rej(id){modal(`<h2>Catatan Revisi</h2><label>Jelaskan bagian yang perlu diperbaiki (min. 10 karakter)</label><textarea id="rn" rows="4"></textarea><p id="re" style="color:#DC2626;margin:6px 0 0"></p><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" onclick="closeM()">Batal</button><button class="btn d" onclick="doRej(${id})">Tolak Konten</button></div>`)}
function doRej(id){const n=$('#rn').value.trim();if(n.length<10)return $('#re').textContent='Catatan revisi minimal 10 karakter.';closeM();setStatus(id,'no',n)}

/* ---------- Kalender ---------- */
let CAL={d:new Date(),v:'m',p:''};
function kalender(){const{d,v}=CAL,days=[];
 if(v=='m'){const y=d.getFullYear(),m=d.getMonth();for(let i=0;i<(new Date(y,m,1).getDay()+6)%7;i++)days.push(null);for(let i=1,n=new Date(y,m+1,0).getDate();i<=n;i++)days.push(new Date(y,m,i))}
 else{const s=new Date(d);s.setDate(d.getDate()-(d.getDay()+6)%7);for(let i=0;i<7;i++){const x=new Date(s);x.setDate(s.getDate()+i);days.push(x)}}
 const T=iso(new Date()),ev=DB.filter(c=>c.status=='ok'&&c.date&&(!CAL.p||c.plat==CAL.p)),ttl=v=='m'?d.toLocaleDateString('id-ID',{month:'long',year:'numeric'}):`Minggu ${iso(days[0])} s/d ${iso(days[6])}`;
 return `<div class="row" style="margin-bottom:16px"><button class="btn" onclick="calNav(-1)">&lsaquo;</button><button class="btn" onclick="CAL.d=new Date();render()">Hari Ini</button><button class="btn" onclick="calNav(1)">&rsaquo;</button><h2 style="margin:0 8px">${ttl}</h2><span class="sp"></span>
 <button class="btn ${v=='m'?'p':''}" onclick="CAL.v='m';render()">Bulanan</button><button class="btn ${v=='w'?'p':''}" onclick="CAL.v='w';render()">Mingguan</button>
 <select style="width:auto" onchange="CAL.p=this.value;render()"><option value="">Semua Platform</option>${Object.entries(P).map(([k,x])=>`<option value="${k}" ${CAL.p==k?'selected':''}>${x[0]}</option>`).join('')}</select><button class="btn p" onclick="schedM()">+ Jadwalkan Konten</button></div>
 <div class="tw"><div class="cal" style="min-width:700px">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x=>`<div class="h">${x}</div>`).join('')}${days.map(x=>{if(!x)return '<div></div>';const k=iso(x);
 return `<div class="${k==T?'td':''}"><b>${x.getDate()}</b>${ev.filter(c=>c.date.slice(0,10)==k).sort((a,b)=>a.date<b.date?-1:1).map(c=>`<button class="chip" style="border-color:${CAT[c.cat]};background:${CAT[c.cat]}1A" onclick="openC(${c.id})">${AB[c.plat]} ${c.date.slice(11)} ${E(c.title)}</button>`).join('')}</div>`}).join('')}</div></div>`}
function calNav(n){const d=CAL.d;CAL.d=CAL.v=='m'?new Date(d.getFullYear(),d.getMonth()+n,1):new Date(d.getFullYear(),d.getMonth(),d.getDate()+7*n);render()}
function openC(id){const c=DB.find(x=>x.id==id);modal(`<h2>${E(c.title)}</h2><p>${plat(c.plat)} ${cpill(c.cat)}</p><p class="mu">Tayang: ${c.date.replace('T',' ')}</p><p style="white-space:pre-wrap">${E(c.caption)}</p><p style="color:var(--p)">${E(c.tags)}</p>
 <label>Ubah Jadwal</label><input type="datetime-local" id="nd" value="${c.date}"><div class="row" style="margin-top:12px"><button class="btn s" onclick="copyCap(${id})">Salin Caption</button><button class="btn s" onclick="copyCap(${id},1)">Unduh File Aset</button><span class="sp"></span><button class="btn" onclick="closeM()">Tutup</button><button class="btn p" onclick="setDate(${id},$('#nd').value)">Simpan Jadwal</button></div>`)}
function schedM(){const l=DB.filter(c=>c.status=='ok'&&!c.date);modal(`<h2>Jadwalkan Konten</h2>${l.length?`<label>Konten disetujui (belum terjadwal)</label><select id="sc">${l.map(c=>`<option value="${c.id}">${E(c.title)}</option>`).join('')}</select><label>Tanggal &amp; jam tayang</label><input type="datetime-local" id="nd">`:'<p class="mu">Belum ada konten disetujui tanpa jadwal.</p>'}<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" onclick="closeM()">Tutup</button>${l.length?'<button class="btn p" onclick="setDate($(\'#sc\').value,$(\'#nd\').value)">Simpan</button>':''}</div>`)}
function setDate(id,d){if(!d)return toast('Pilih tanggal dan jam tayang',false);DB.find(c=>c.id==id).date=d;save();closeM();toast('Jadwal disimpan');render()}

/* ---------- Laporan ---------- */
let RP={a:'',b:'',p:'',c:''};
const rf=()=>DB.filter(c=>(!RP.a||c.created>=RP.a)&&(!RP.b||c.created<=RP.b)&&(!RP.p||c.plat==RP.p)&&(!RP.c||c.cat==RP.c));
function laporan(){return `<div class="card np" style="margin-bottom:16px"><div class="row"><div><label>Tanggal Mulai</label><input type="date" value="${RP.a}" onchange="RP.a=this.value;rb()"></div><div><label>Tanggal Akhir</label><input type="date" value="${RP.b}" onchange="RP.b=this.value;rb()"></div>
 <div><label>Platform</label><select onchange="RP.p=this.value;rb()"><option value="">Semua</option>${Object.entries(P).map(([k,x])=>`<option value="${k}" ${RP.p==k?'selected':''}>${x[0]}</option>`).join('')}</select></div>
 <div><label>Kategori</label><select onchange="RP.c=this.value;rb()"><option value="">Semua</option>${Object.keys(CAT).map(k=>`<option ${RP.c==k?'selected':''}>${k}</option>`).join('')}</select></div><span class="sp"></span>
 <button class="btn" style="margin-top:20px;color:#DC2626" onclick="exp('pdf',this)">Ekspor PDF</button><button class="btn" style="margin-top:20px;color:#16A34A" onclick="exp('xls',this)">Ekspor Excel</button></div></div><div id="rp">${rbody()}</div>`}
const rb=()=>$('#rp').innerHTML=rbody();
function rbody(){const r=rf(),box=(t,a,fn)=>`<div class="card"><h3>${t}</h3>${a.map(([k,n])=>`<div class="row" style="justify-content:space-between"><span>${n}</span><b>${r.filter(c=>c[fn]==k).length}</b></div>`).join('')}</div>`;
 return `<div class="card" style="margin-bottom:16px"><div class="mu" style="font-size:12px;font-weight:600">Total konten pada periode terpilih</div><div style="font-size:28px;font-weight:700">${r.length}</div></div>
 <div class="grid g3">${box('Rekap per Platform',Object.entries(P).map(([k,v])=>[k,v[0]]),'plat')}${box('Rekap per Kategori',Object.keys(CAT).map(k=>[k,k]),'cat')}${box('Rekap per Status',Object.entries(ST).map(([k,v])=>[k,v[0]]),'status')}</div>
 <div class="card tw"><h3>Rincian Konten</h3>${r.length?`<table><tr><th>Judul</th><th>Platform</th><th>Kategori</th><th>Jenis</th><th>PJ</th><th>Status</th><th>Jadwal</th></tr>${r.map(c=>`<tr><td>${E(c.title)}</td><td>${plat(c.plat)}</td><td>${E(c.cat)}</td><td>${TY[c.type]}</td><td>${E(c.owner)}</td><td>${stat(c.status)}</td><td>${c.date.replace('T',' ')||'-'}</td></tr>`).join('')}</table>`:empty('Tidak ada data pada filter ini.')}</div>`}
function exp(t,b){b.disabled=true;const o=b.textContent;b.textContent='Memproses...';
 setTimeout(()=>{b.disabled=false;b.textContent=o;if(t=='pdf')return print();
  const rows=[['Judul','Platform','Kategori','Jenis','Penanggung Jawab','Status','Jadwal'],...rf().map(c=>[c.title,P[c.plat][0],c.cat,TY[c.type],c.owner,ST[c.status][0],c.date])],a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(',')).join('\n')],{type:'text/csv'}));a.download='laporan-konten.csv';a.click();toast('Laporan diekspor')},600)}


