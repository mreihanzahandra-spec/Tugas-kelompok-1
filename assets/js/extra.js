/* Modul tambahan: Data Master (User, Akun Sosmed, Kategori), Bank Ide & Template */
const PN=Object.values(P).map(v=>v[0]),OPT=['url','ref'];
const MD=store('umkm_md')||{
 users:[{id:1,nama:'Pemilik UMKM',email:'admin@umkm.id',role:'Admin',aktif:'Aktif'},{id:2,nama:'Rina',email:'rina@umkm.id',role:'Content Creator',aktif:'Aktif'}],
 akun:[{id:1,nama:'@kopinusantara.id',plat:'Instagram',url:'https://instagram.com/kopinusantara.id',aktif:'Aktif'},{id:2,nama:'@kopinusantara',plat:'TikTok',url:'',aktif:'Aktif'},{id:3,nama:'Kopi Nusantara',plat:'Facebook',url:'',aktif:'Aktif'},{id:4,nama:'0812-0000-0000',plat:'WhatsApp Status',url:'',aktif:'Aktif'}],
 kat:Object.entries(CAT).map(([n,w],i)=>({id:i+1,nama:n,desc:'Pilar konten '+n,warna:w})),
 ide:[{id:1,judul:'Resep kopi dingin 3 bahan',plat:'Instagram',catatan:'Reels singkat 15 detik, fokus visual es batu dan susu.',ref:''}],
 tpl:[{id:1,judul:'Sapaan pagi',teks:'Selamat pagi, Sobat Kopi! Mulai hari dengan secangkir favorit dari kami.\n#kopinusantara'}]};
const MS={
 users:{t:'Manajemen User (Tim)',admin:1,cols:[['nama','Nama Lengkap'],['email','Email'],['role','Peran'],['aktif','Status Akun']],f:[['nama','Nama Lengkap'],['email','Email','email'],['role','Peran',['Admin','Content Creator']],['aktif','Status Akun',['Aktif','Nonaktif']]]},
 akun:{t:'Data Akun Media Sosial',cols:[['nama','Nama Akun / Username'],['plat','Platform'],['url','Tautan Profil'],['aktif','Status']],f:[['nama','Nama Akun / Username'],['plat','Platform',PN],['url','Tautan Profil'],['aktif','Status',['Aktif','Nonaktif']]]},
 kat:{t:'Kategori & Pilar Konten',cols:[['nama','Nama Kategori'],['desc','Deskripsi Singkat'],['warna','Badge Warna']],f:[['nama','Nama Kategori'],['desc','Deskripsi Singkat'],['warna','Badge Warna','color']]},
 ide:{f:[['judul','Judul Ide'],['plat','Target Platform',PN],['catatan','Catatan Konsep','area'],['ref','Referensi (tautan)']]},
 tpl:{f:[['judul','Nama Template'],['teks','Isi Teks (caption & hashtag)','area']]}};
function mdSave(){store('umkm_md',MD);Object.keys(CAT).forEach(x=>delete CAT[x]);MD.kat.forEach(x=>CAT[x.nama]=x.warna)}
mdSave();

function master(k){const s=MS[k],ro=!isA();if(s.admin&&ro)return empty('Halaman ini khusus Admin.');
 return `<div class="row" style="justify-content:space-between;margin-bottom:16px"><h1 style="margin:0">${s.t}</h1>${ro?pill('Hanya lihat','#475569','#F1F5F9'):`<button class="btn p" onclick="mf('${k}')">+ Tambah Data</button>`}</div>
 <div class="card tw">${MD[k].length?`<table><tr>${s.cols.map(c=>`<th>${c[1]}</th>`).join('')}${ro?'':'<th>Aksi</th>'}</tr>${MD[k].map(r=>`<tr>${s.cols.map(([n])=>`<td>${n=='warna'?pill(E(r.nama),'#fff',r[n]):E(r[n])||'-'}</td>`).join('')}${ro?'':`<td class="row"><button class="btn s" onclick="mf('${k}',${r.id})">Edit</button>${k=='users'?`<button class="btn s" onclick="toast('Password direset')">Reset Password</button><button class="btn s d" onclick="tg(${r.id})">${r.aktif=='Aktif'?'Nonaktifkan':'Aktifkan'}</button>`:`<button class="btn s d" onclick="mdel('${k}',${r.id})">Hapus</button>`}</td>`}</tr>`).join('')}</table>`:empty('Belum ada data.')}</div>`}
function mf(k,id){const r=MD[k].find(x=>x.id==id)||{};
 modal(`<h2>${id?'Edit':'Tambah'} Data</h2>${MS[k].f.map(([n,l,t])=>`<label>${l}</label>`+(Array.isArray(t)?`<select id="m_${n}">${t.map(o=>`<option ${r[n]==o?'selected':''}>${o}</option>`).join('')}</select>`:t=='area'?`<textarea id="m_${n}" rows="4">${E(r[n])}</textarea>`:`<input id="m_${n}" type="${t||'text'}" value="${E(r[n]||(t=='color'?'#2563EB':''))}">`)).join('')}<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" onclick="closeM()">Batal</button><button class="btn p" onclick="ms('${k}',${id||0})">Simpan</button></div>`)}
function ms(k,id){const o={};for(const[n,l]of MS[k].f){o[n]=$('#m_'+n).value.trim();if(!o[n]&&!OPT.includes(n))return toast(l+' wajib diisi',false)}
 id?Object.assign(MD[k].find(x=>x.id==id),o):MD[k].push({id:Date.now(),...o});mdSave();closeM();toast('Data tersimpan');render()}
function mdel(k,id){confirmDel(()=>{MD[k]=MD[k].filter(x=>x.id!=id);mdSave();toast('Data dihapus');render()})}
function tg(id){const r=MD.users.find(x=>x.id==id);r.aktif=r.aktif=='Aktif'?'Nonaktif':'Aktif';mdSave();toast('Status akun diperbarui');render()}

let BT='ide';
function bank(){const pk=n=>Object.keys(P).find(k=>P[k][0]==n);
 return `<div class="row" style="margin-bottom:16px"><button class="btn ${BT=='ide'?'p':''}" onclick="BT='ide';render()">Bank Ide Konten</button><button class="btn ${BT=='tpl'?'p':''}" onclick="BT='tpl';render()">Template Caption &amp; Hashtag</button><span class="sp"></span><button class="btn p" onclick="mf(BT)">+ Tambah ${BT=='ide'?'Ide':'Template'}</button></div>
 ${MD[BT].length?`<div class="grid g3">${MD[BT].map(r=>`<div class="card"><h3>${E(r.judul)}</h3>${BT=='ide'?`${plat(pk(r.plat))}<p style="white-space:pre-wrap">${E(r.catatan)}</p>${r.ref?`<a href="${E(r.ref)}" target="_blank" rel="noopener">Referensi</a>`:''}`:`<p style="white-space:pre-wrap">${E(r.teks)}</p>`}
 <div class="row" style="margin-top:8px">${BT=='ide'?`<button class="btn s p" onclick="useIde(${r.id})">Gunakan Jadi Konten</button>`:`<button class="btn s p" onclick="cpt(${r.id})">Salin Teks</button>`}<button class="btn s" onclick="mf(BT,${r.id})">Edit</button><button class="btn s d" onclick="mdel(BT,${r.id})">Hapus</button></div></div>`).join('')}</div>`:`<div class="card">${empty('Belum ada data di tab ini.')}</div>`}`}
function useIde(id){const r=MD.ide.find(x=>x.id==id);window.PRE={title:r.judul,caption:r.catatan,plat:Object.keys(P).find(k=>P[k][0]==r.plat)};location.hash='form/new'}
function cpt(id){navigator.clipboard.writeText(MD.tpl.find(x=>x.id==id).teks).then(()=>toast('Teks disalin')).catch(()=>toast('Gagal menyalin',false))}

window.EXTRA={user:()=>master('users'),akun:()=>master('akun'),kategori:()=>master('kat'),bank};
Object.assign(TT,{user:'Manajemen User',akun:'Akun Media Sosial',kategori:'Kategori & Pilar',bank:'Bank Ide & Template'});
NAV.splice(4,0,['bank','Bank Ide & Template']);
NAV.push(['user','Manajemen User','a'],['akun','Akun Media Sosial'],['kategori','Kategori & Pilar']);
render();
