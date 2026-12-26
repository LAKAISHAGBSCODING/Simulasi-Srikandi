const go=(m,o=null)=>{S.m=m;S.o=o;S.j=S.sta=S.tmp=null;S.hp=S.lap=S.dlg=null};
const pisah=id=>{const i=id.indexOf('|');return[id.slice(0,i),id.slice(i+1)]},ganda=(L,b,l)=>b!=l&&L.includes(b);
const ev=(x,t,c)=>(x.ev=x.ev||[]).push({t,o:S.p,c,d:today,w:jam()}),kini=()=>tgl(today)+' pukul '+jam();
const A={
 unit:(d,l)=>{const U=S.s.unit;if(ganda(U.map(u=>u.n),d.n,l))return'Unit kerja itu sudah ada.';const q={n:d.n,i:d.i,sk:d.sk,al:d.al};if(l){U[U.findIndex(u=>u.n==l)]=q;U.forEach(u=>{if(u.i==l)u.i=d.n});S.s.jab.forEach(j=>{if(uj(j)==l)S.s.ju[j]=d.n});setSt('unit',l)}else U.push(q);setSt('unit',d.n,d.st);S.o=null;msg='Data berhasil disimpan di Daftar Unit Kerja.'},
 logo:d=>{S.s.logo=d.l;S.s.lw=tgl(today)+' pukul '+jam();S.s.qr=!!d.qr;msg='Logo tersimpan. Sekarang muncul di Beranda.'},
 jab:(d,l)=>{const J=S.s.jab;if(ganda(J,d.n,l))return'Jabatan itu sudah ada.';if(l){J[J.indexOf(l)]=d.n;S.s.akun.forEach(a=>{if(a.j==l)a.j=d.n});setSt('jab',l)}else{J.push(d.n);done(0)}S.s.ju[d.n]=d.u;setSt('jab',d.n,d.st);S.o=null;msg='Data berhasil disimpan di Daftar Jabatan.'+(l?'':' Jabatan ini sekarang bisa dipilih saat membuat akun.')},
 akun:d=>{if(ada(d.n))return'Nama itu sudah punya akun.';S.s.akun.push({n:d.n,j:d.j,l:4,h:[d.h]});setSt('akun',d.n,d.st);S.o=null;done(1);msg='Akun '+d.n+' dibuat. Klik Keluar untuk melihatnya di pilihan akun.'},
 hak:(d,n)=>{const a=ada(n),h=Object.keys(H).filter(k=>d['h_'+k]);if(!h.length)return'Pilih minimal satu hak akses.';if(n==S.p&&d.st!='Aktif')return'Akun yang sedang dipakai tidak bisa dinonaktifkan.';a.h=h;a.j=d.j;setSt('akun',n,d.st);S.o=null;if(h.length>1)done(10);msg=n+' sekarang punya hak akses: '+h.map(k=>H[k]).join(', ')+'.'},
 ls:(d,id)=>{const[k,l]=pisah(id),L=ls(k);if(ganda(L,d.n,l))return'Data itu sudah ada.';if(l){L[L.indexOf(l)]=d.n;setSt(k,l);delete S.s.mt[k+':'+l]}else L.push(d.n);if(k=='jenis')S.s.mt[k+':'+d.n]=d.x;if(k=='sifat')S.s.mt[k+':'+d.n]=d.q?'Ya':'Tidak';setSt(k,d.n,d.st);S.o=null;msg='Data berhasil disimpan. Sekarang muncul sebagai pilihan di formulir.'},
 lo:(d,id)=>{const[k,l]=pisah(id),n=l||(d.jt=='Eksternal Non Srikandi'?d.lr:d.n);if(!n)return d.jt=='Eksternal Non Srikandi'?'Isi Nama Instansi Luar.':'Pilih penggunanya dulu.';if(!l){if(ls(k).includes(n))return'Data itu sudah ada.';ls(k).push(n)}if(k=='ttdL'&&d.ft)S.s.mt['ttdL:'+n]=d.ft;setSt(k,n,d.st);S.o=null;msg='Data berhasil disimpan. Sekarang muncul sebagai pilihan di formulir surat.'},
 gr:(d,id)=>{const[k,l]=pisah(id),G=S.s.gr[k];if(ganda(G.map(g=>g.n),d.n,l))return'Grup itu sudah ada.';if(l){const g=G.find(g=>g.n==l);g.n=d.n;g.d=d.d;g.a=orangU().filter((o,i)=>d['o_'+i]).map(o=>o.n)}else G.push({n:d.n,d:d.d,a:[],t:today});S.o=null;msg=l?'Grup tersimpan.':'Grup dibuat. Klik ikon pensil untuk mengisi anggotanya.'},
 klas:(d,l)=>{const K=S.s.klas;if(ganda(K.map(x=>x.k),d.k,l))return'Kode itu sudah dipakai.';if(l)K[K.findIndex(x=>x.k==l)]=d;else{K.push(d);done(2)}setSt('klas',d.k,d.st);S.o=null;msg='Klasifikasi tersimpan. Kode ini bisa dipakai di surat dan berkas.'},
 tpl:(d,l)=>{const q={j:d.j,f:d.f,u:'42 KB'},i=S.s.tpl.findIndex(t=>t.j==l);if(i<0)S.s.tpl.push(q);else S.s.tpl[i]=q;S.o=null;msg='Template tersimpan di Daftar Template Naskah.'},
 fmt:(d,l)=>{if(!d.f.includes('{N}'))return'Kombinasi harus memuat {N}, supaya nomor tiap surat berbeda.';const q={j:d.j,f:d.f,bl:d.bl,rs:d.rs,jp:d.jp,no:+d.no,v:[0,1,2,3,4].map(i=>d['v'+i])},i=S.s.pn.findIndex(p=>p.j==l);if(i<0)S.s.pn.push(q);else S.s.pn[i]=q;S.o=null;msg='Penomoran otomatis tersimpan.'},
 hapus:(d,id)=>{const[k,n]=pisah(id),s=S.s;S.hp=null;const surat=[...s.masuk,...s.keluar],tolak=t=>{gagal='Tidak bisa dihapus. '+t;return 1};
  if(k=='akun'){if(M.some(m=>m[0]==n))return tolak('Akun contoh ini dipakai di misi.');if(surat.some(x=>[...AR(x.ke),...AR(x.tb),x.by,...AR(x.v),x.t].includes(n)))return tolak('Akun ini masih punya surat.');s.akun=s.akun.filter(a=>a.n!=n)}
  else if(k=='jab'){if(s.akun.some(a=>a.j==n))return tolak('Masih ada pengguna dengan jabatan ini.');s.jab=s.jab.filter(j=>j!=n)}
  else if(k=='unit'){if(s.jab.some(j=>uj(j)==n)||s.unit.some(u=>u.i==n))return tolak('Masih ada jabatan atau unit lain di bawahnya.');s.unit=s.unit.filter(u=>u.n!=n)}
  else if(k=='klas'){if([...s.keluar,...s.berkas].some(x=>x.k==n))return tolak('Kode ini sudah dipakai di surat atau berkas.');s.klas=s.klas.filter(x=>x.k!=n)}
  else if(k=='masuk'||k=='keluar')s[k]=s[k].filter(x=>x.id!=n);
  else if(k=='tpl'||k=='pn')s[k]=s[k].filter(x=>x.j!=n);
  else if(s.gr[k])s.gr[k]=s.gr[k].filter(g=>g.n!=n);
  else{if(ls(k).length<2)return tolak('Sisakan minimal satu data.');s.ls[k]=ls(k).filter(x=>x!=n)}
  msg='Data dihapus.'},
 reg:d=>{S.s.masuk.unshift({...d,id:S.s.id++,tl:[]});go('logM');msg='Tersimpan, tapi '+nm2(d.ke)+' belum menerimanya. Klik ikon mata, lalu Kirim Naskah.'},
 regU:(d,id)=>{Object.assign(by('masuk',id),d);S.o=null;msg='Naskah Masuk diperbarui.'},
 kirimMasuk:(d,id)=>{const x=by('masuk',id);x.kirim=1;x.kw=kini();x.tgl=today;S.j=null;done(3);msg='Terkirim. Sekarang surat muncul di akun '+nm2(x.ke)+'.'},
 tl:(d,id)=>{const a=aku().l,K=uniq([...AR(d.ke),...AR(d.lain)]),x=by('masuk',id);if(!K.length)return'Isi salah satu tujuan.';for(const n of K){const b=ada(n).l,[j,w]=b>a?['Disposisi','di bawahmu']:b<a?['Arahan','di atasmu']:['Koordinasi','setara denganmu'];if(j!=S.j)return`Belum tepat. Jabatan ${n} ${w}, jadi pakai ${j}.`}
  const j=S.j,ins=ops('ins').filter((n,i)=>d['i_'+i]).join(', ');if(j=='Disposisi'&&!ins)return'Pilih minimal satu Instruksi Disposisi.';K.forEach(n=>x.tl.push({j,ke:n,ins,p:d.p,bw:d.bw,lp:d.lp,dari:S.p,id:S.s.id++,tgl:today,jam:jam()}));if(j=='Disposisi')done(4);S.o=S.j=null;msg=j+' terkirim ke '+K.join(' dan ')+'. Lihat statusnya di Log '+j+'.'},
 tuntas:(d,id)=>{const x=by('masuk',id);x.sel=uniq([...(x.sel||[]),S.p]);S.o=S.j=null;msg='Naskah ditandai selesai.'},
 konsep:d=>{d.ke=uniq([...AR(d.ke),...AR(d.ke2)]);d.tb=uniq([...AR(d.tb),...AR(d.tb2)]);if(!d.ke.length)return'Isi minimal satu tujuan utama.';const F=d.tipe=='Naskah Final';S.s.keluar.unshift({...d,by:S.p,id:S.s.id++,tgl:today,jw:jam(),st:F?'Final':'Konsep',ev:[{t:'Dibuat',o:S.p,d:today,w:jam()}]});const p=S.s.pn.find(p=>p.j==d.jenis);if(!F&&p)p.no++;const r=d.ref&&by('masuk',d.ref);if(r&&milik(r)){r.balas=uniq([...(r.balas||[]),S.p]);if(r.auto)done(12)}go('logK');msg=F?'Naskah Final tersimpan. Klik ikon mata, lalu Kirim Naskah.':'Konsep tersimpan. Klik ikon mata, lalu Kirim Konsep supaya sampai ke verifikator.'},
 ajukan:(d,id)=>{const x=by('keluar',id);x.st='Verifikasi';ev(x,'Dikirim Ke Verifikator');S.o=S.j=null;done(5);x.vi=0;msg='Konsep masuk ke akun '+AR(x.v)[0]+' untuk diperiksa.'},
 revisi:(d,id)=>{const x=by('keluar',id);x.hal=d.hal;x.isi=d.isi;x.file=d.file;if(x.st=='Ditolak')x.rev=1;if(!final(x))x.st='Konsep';x.cat='';x.acc=x.diV=x.vi=0;x.cvs={};ev(x,'Diperbarui');S.o=null;msg='Naskah Keluar diperbarui. Klik ikon mata untuk mengirimnya.'},
 verif:(d,id)=>{const x=by('keluar',id),ke=tahap(x)+1;(x.cvs=x.cvs||{})[S.p]=d.c;S.j=null;if(d.p=='Ditolak'){x.st='Ditolak';x.cat=d.c;x.oleh=S.p;x.diV=0;x.tahan=1;ev(x,'Ditolak Oleh Verifikator '+ke,d.c);msg='Naskah ditolak. Klik Teruskan, lalu Ke Konseptor, supaya '+x.by+' bisa memperbaikinya.'}else{ev(x,'Disetujui Oleh Verifikator '+ke,d.c);x.vi=ke;done(6);S.o=null;const L=AR(x.v);if(ke<L.length)msg='Disetujui. Surat lanjut ke verifikator berikutnya, '+L[ke]+'.';else{x.st='Menunggu tanda tangan';msg='Disetujui. Surat lanjut ke '+x.t+'.'}}},
 konseptor:(d,id)=>{const x=by('keluar',id);x.tahan=0;ev(x,'Dikembalikan Ke Konseptor');S.o=S.j=null;msg='Naskah dikembalikan ke '+x.by+'. Di akunnya, buka Log Naskah Keluar lalu klik ikon pensil kuning.'},
 pdf:()=>{gagal='Di aplikasi asli, tombol ini memuat ulang pratinjau PDF. Di simulasi pratinjaunya selalu yang terbaru.';return 1},
 unduh:()=>{gagal='Di aplikasi asli, file naskahnya terunduh. Di simulasi tidak ada file yang diunduh.';return 1},
 cetak:()=>{gagal='Di aplikasi asli, jendela cetak akan terbuka. Di simulasi tidak dicetak.';return 1},
 keV:()=>{gagal='Dipakai untuk mengembalikan ke verifikator sebelumnya. Untuk latihan, pakai Ke Konseptor.';return 1},
 meterai:()=>{gagal='Di aplikasi asli, ini untuk menempelkan e-Meterai. Tidak dipakai di simulasi.';return 1},
 nomorT:()=>{gagal='Nomor naskah sudah tercantum, jadi tidak perlu ambil nomor lagi.';return 1},
 acc:(d,id)=>{const x=by('keluar',id);x.ct=d.c;S.j=null;if(d.p=='Tolak'){x.st='Ditolak';x.cat=d.c;x.oleh=S.p;x.diV=1;ev(x,'Ditolak Oleh Penandatangan 1',d.c);S.o=null;msg=`Ditolak. Surat kembali ke ${x.by} dan harus diverifikasi ulang.`}else{x.acc=1;ev(x,'Disetujui Oleh Penandatangan 1',d.c);msg='Disetujui. Sekarang isi Form TTE di bawah untuk menandatangani.'}},
 ttd:(d,id)=>{if(!d.no)return'Isi Nomor Naskah.';if(d.c!='latihan123')return'Key Phrase salah. Untuk latihan, isi latihan123.';by('keluar',id).no=d.no;S.j='ttdYa';return 1},
 ttdYa:(d,id)=>{const x=by('keluar',id);x.st='Ditandatangani';ev(x,'Ditandatangani Oleh Penandatangan 1');S.j=null;msg='Surat sudah sah, tapi belum terkirim. Klik Pilih Aksi, lalu Kirim Naskah.'},
 kirimKeluar:(d,id)=>{const x=by('keluar',id);x.st='Terkirim';x.kw=kini();S.j=null;ev(x,'Naskah Dikirim');if(!final(x))done(7);const D=AR(x.ke).filter(ada),TB=AR(x.tb).filter(ada);if(D.length||TB.length){x.mid=S.s.id++;S.s.masuk.unshift({id:x.mid,nama:x.t||x.by,asal:x.via||'Bidang Umum',no:x.no,jenis:x.jenis,sifat:x.sifat,hal:x.hal,isi:x.isi,ke:D,tb:TB,file:x.file,tgl:today,kirim:1,auto:1,tl:[]});if(final(x))done(11);msg=`Terkirim. Karena ${[...D,...TB].join(', ')} memakai Srikandi, suratnya langsung masuk ke akunnya tanpa dicatat TU.`}else msg='Surat terkirim ke '+nm2(x.ke)+'.'},
 selesai:d=>{S.tmp=d.c;S.j='selYa';return 1},
 selYa:(d,id)=>{tlId(id).t.ok=S.tmp;S.o=S.j=S.tmp=null;done(8);msg='Penyelesaian berhasil. Status tindak lanjutnya sekarang Sudah.'},
 berkas:d=>{S.s.berkas.push({n:d.n,k:d.k,lf:d.lf,ur:d.ur,nb:S.s.berkas.filter(b=>b.k==d.k).length+1,tgl:today,id:S.s.id++});S.o=null;msg='Berkas dibuat. Sekarang buka Daftar Naskah Masuk, lalu klik ikon folder.'},
 bu:(d,id)=>{Object.assign(by('berkas',id),{n:d.n,lf:d.lf,ur:d.ur});S.o=null;msg='Berkas diperbarui.'},
 isi:(d,id)=>{const[j,a]=id.split('-');by(j=='m'?'masuk':'keluar',a).berkas=+d.b;S.o=null;msg='Surat masuk ke berkas. Kunci berkasnya di Pemberkasan Arsip Aktif.'},
 kunci:(d,id)=>{S.o=null;if(![...S.s.masuk,...S.s.keluar].some(x=>x.berkas==id)){gagal='Berkas masih kosong. Masukkan surat dulu lewat ikon folder di Daftar Naskah Masuk.';return 1}by('berkas',id).kunci=1;done(9);msg='Berkas ditutup dan masa simpannya sudah dihitung.'},
 tmpl:()=>{gagal='Di aplikasi asli, tombol ini mengunduh template Excel. Di simulasi tidak ada file yang diunduh.';return 1},
 upl:()=>{S.s.man.push({id:S.s.id++,k:S.s.klas[0].k,n:'Berkas contoh dari Excel '+(S.s.man.length+1),w:tgl(today),i:3});msg='Satu berkas contoh dimasukkan, seolah-olah dari file Excel.'},
 lap:(d,k)=>{S.lap={...d,k};return 1}};
// Orang, hak akses, dan menu yang sedang dibuka harus selalu cocok
function pas(){if(S.in&&(!aku()||!akt('akun',S.p)))S.in=0;if(!S.in)return;const h=aku().h;if(!h.includes(S.r))S.r=h[0];if(S.m!='profil'&&!R[S.r].some(m=>m[0]==S.m))go('dash')}
const IM={'':'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z','Naskah Masuk':'M3 6h18v12H3zM3 7l9 6 9-6','Naskah Keluar':'M4 12l16-8-6 16-3-6z',Instansi:'M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3',Pengguna:'M9 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 010 6M18 14c2 1 3 3 3 6','Klasifikasi Arsip':'M4 6h16M4 12h16M4 18h16','Tata Naskah Dinas':'M6 3h9l4 4v14H6zM9 12h7M9 16h7'};
const gb=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IM[k]||'M3 6h6l2 2h10v11H3z'}"/></svg>`;
let gagal='';
function draw(){pas();
 const n=M.findIndex((x,i)=>!S.s.done.includes(i)),c=M[n],jalur=(r,m)=>{const q=R[r].find(x=>x[0]==m);return q?[q[2]||q[1],q[3]].filter(Boolean):['Pengaturan Akun']};
 let k='';if(c){const p=ada(c[0]);k=!S.in?`Masuk sebagai <strong>${c[0]}</strong>.`:S.p!=c[0]?`Klik namamu di kanan atas, <strong>Keluar</strong>, lalu masuk sebagai <strong>${c[0]}</strong>.`:!p.h.includes(c[1])?`${c[0]} tidak punya hak akses ${H[c[1]]} lagi. Tambahkan dulu lewat akun Ratna.`:S.r!=c[1]?`Klik namamu di kanan atas, <strong>Ubah Hak Akses</strong>, lalu pilih <strong>${H[c[1]]}</strong>.`:`Menu <strong>${jalur(c[1],c[2]).join(' → ')}</strong>. ${c[4]}`}
 $('misi').innerHTML=`<div class="bar">${M.map((x,i)=>`<i class="${S.s.done.includes(i)?'ok':''}"></i>`).join('')}</div>`+(c?`<h3>Misi ${n+1} dari ${M.length}: ${c[3]}</h3><p>${k}</p>`:`<h3>Semua misi selesai</h3><p>Coba ulang dari awal, lalu tolak suratnya saat verifikasi.</p>`);
 $('masuk').hidden=!!S.in||!!S.bk;$('buku').hidden=!!S.in||!S.bk;document.querySelector('footer').hidden=!S.in&&!!S.bk;if(!S.in&&S.bk&&!$('buku').firstChild)$('buku').innerHTML=gambarBuku();document.querySelectorAll('.wm').forEach(x=>x.innerHTML=PEMBUAT);$('app').hidden=!S.in;
 $('orang').innerHTML=S.s.akun.map((x,i)=>akt('akun',x.n)?`<button data-orang="${i}">${e(x.n)}<small>${e(x.j)}</small></button>`:'').join('');
 $('daftar').innerHTML=M.map((x,i)=>`<li class="${S.s.done.includes(i)?'ok':''}">${x[3]} (${x[0]}, ${H[x[1]]})</li>`).join('');
 $('undo').disabled=!S.h.length;save();if(!S.in){$('msg').innerHTML='';const P=$('pindahW');if(P)P.remove();if(S.pd)jendelaPindah();return}
 const a=aku();$('siapa').innerHTML=`<i>${e(a.n.replace(/^(Pak|Bu) /,'')[0])}</i><span><b>${e(a.n)}</b><small>${e(a.j)}<br>${e(uj(a.j))}, Kantor Contoh</small></span>`;
 $('nama').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4.500 4.500 0 100-9 4.500 4.500 0 000 9zM4 21c0-5 4-7 8-7s8 2 8 7"/></svg><span>${e(a.n)}<small>${H[S.r]}</small></span>`;$('profil').open=false;
 const sub=S.o&&V[S.m]&&!['b'].includes(S.o[0])&&/^(terima|Disposisi|Koordinasi|Arahan|dafM|logM|temM|dafK|pemK|logK|verif|ttd)$/.test(S.m)?[String(S.o)[1]==':'?'Ubah':TLJ.includes(S.j)?'Form':'Detail']:[];$('jejak').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 8h-3v9h-4v-6h-4v6H6v-9H3z"/></svg> / '+(S.m=='dash'?'Beranda':[...jalur(S.r,S.m),...sub].map(e).join(' / '));
 let g='',out='';const L=R[S.r],tb=(m,i)=>`<button data-menu="${m[0]}" aria-pressed="${m[0]==S.m}">${i?gb(m[0]=='umum'?'Naskah Keluar':m[1]?'x':''):''}${m[3]}</button>`;
 for(let i=0;i<L.length;){const m=L[i];if(m[1]!=g){g=m[1];if(g)out+=`<h4>${g}</h4>`}if(!m[2]){out+=tb(m,1);i++;continue}const q=[];while(i<L.length&&L[i][1]==m[1]&&L[i][2]==m[2])q.push(L[i++]);out+=`<details ${q.some(x=>x[0]==S.m)?'open':''}><summary>${gb(m[2])}<span>${m[2]}</span></summary>${q.map(x=>tb(x)).join('')}</details>`}
 $('menu').innerHTML=out;$('sisi').classList.remove('on');
 $('msg').innerHTML=msg||gagal?`<div class="ov atas"><div class="md sw" role="alertdialog" aria-modal="true" aria-label="${msg?'Berhasil':'Perhatian'}"><i class="${msg?'hj':'or'}">${msg?gi('cek'):'!'}</i><h2>${msg?'Berhasil':'Perhatian'}</h2><p>${e(msg||gagal)}</p><div class="acts"><button class="b" data-ok>OK</button></div></div></div>`:'';$('isi').innerHTML=V[S.m]()+(S.hp?modal('Hapus Data',`<p>Yakin ingin menghapus data ini?</p><div class="acts r"><button class="m" data-a="hapus" data-id="${e(S.hp)}">Ya, hapus</button><button class="k" data-o="">Batal</button></div>`):'')+(S.dlg?modal('Pilih Hak Akses',`<div class="ha">${a.h.map(k=>`<button data-peran="${k}" aria-pressed="${k==S.r}"><b>${H[k]}</b><small>${k==S.r?'Sedang digunakan':'Aktif'}</small></button>`).join('')}</div>`+acts('<button class="k" data-o="">Tutup</button>')):'');
 document.querySelectorAll('form[data-a=reg],form[data-a=konsep]').forEach(f=>{[...f.elements].forEach(x=>{if(x.value&&/^(text|textarea|date)$/.test(x.type)&&!x.readOnly){x.dataset.c=x.value;x.defaultValue='';x.value=''}});f.querySelector('.hd').insertAdjacentHTML('beforeend','<button type="button" data-contoh>Isi contoh</button>')});
 $('panel').className=S.m=='dash'||document.querySelector('.kep')?'polos':'';
 cip();(document.querySelector('.atas .md button')||document.querySelector('.md input:not([readonly]):not([type=radio]),.md textarea,.md button'))?.focus();msg=gagal=''}
function run(a,d,id){const b=JSON.stringify(S.s);msg=gagal='';const di=S.m+S.o;const er=A[a](d,id);if(typeof er=='string')return er;if(!er){S.h.push(b);S.h=S.h.slice(-20);S.s.log.unshift({p:S.p,t:msg,w:new Date().toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})});S.s.log=S.s.log.slice(0,50)}draw();if(di!=S.m+S.o)scrollTo(0,0)}
document.addEventListener('submit',v=>{v.preventDefault();const f=v.target,d=Object.fromEntries([...new FormData(f)].map(([k,x])=>[k,f.querySelector(`.ms input[name="${k}"]`)?pecah(x):x.trim()])),E=f.querySelector('.err');
 const rk=[...f.querySelectorAll('.rd')].find(r=>!r.querySelector(':checked')),kosong=[...f.elements].find(x=>x.dataset.w!=null&&!x.value.trim())||rk?.querySelector('input');
 if(kosong){E.textContent='Isi dulu: '+(kosong.type=='radio'?kosong.closest('.lb'):kosong.closest('label,.lb')).firstElementChild.textContent.replace('*','').trim()+'.';(kosong.type=='hidden'?kosong.previousElementSibling:kosong).focus();return}
 const er=run(f.dataset.a,d,f.dataset.id);if(er)E.textContent=er});
const saring=w=>{const q=[...w.querySelectorAll('[data-cari]')],lim=+w.querySelector('[data-lim]').value;let n=0,t=0;w.querySelectorAll('tbody tr').forEach(r=>{const ok=q.every(i=>{const c=(r.cells[i.dataset.cari]?.textContent||'').toLowerCase(),v=i.type=='date'?(i.value?tgl(i.value):''):i.value;return!v||(i.tagName=='SELECT'?c==v.toLowerCase():c.includes(v.toLowerCase()))});if(ok)t++;r.hidden=!ok||++n>lim});w.querySelector('.jml').textContent=ujung(Math.min(t,lim),t,w.dataset.srt!=null)};
document.addEventListener('input',v=>{const t=v.target;if(t.name=='tipe'&&t.form?.dataset.a=='konsep'){const q=[...t.form.elements].filter(x=>x.name&&x.type!='radio'&&x.name!='no'&&!x.readOnly).map(x=>[x.name,x.value]);S.o=t.value=='Naskah Final'?'final':null;draw();const F=document.querySelector('form[data-a=konsep]').elements;q.forEach(([n,w])=>{if(F[n])F[n].value=w});cip();document.querySelector('[name=tipe]:checked').focus();return}const E=t.closest('form')?.querySelector('.err');if(E)E.textContent='';const w=t.closest('.tb');if(w)saring(w);
 if(t.name=='k'&&t.form?.dataset.a=='berkas'){const k=S.s.klas.find(x=>x.k==t.value),F=t.form.elements;F.ra.value=k?k.a+' tahun':'';F.ri.value=k?k.i+' tahun':'';F.pa.value=k?.x||'';F.kn.value=k?k.km||'Biasa':'';F.nb.value=k?S.s.berkas.filter(b=>b.k==k.k).length+1:''}
 if(/^(k|jenis|sifat|via)$/.test(t.name)&&t.form?.dataset.a=='konsep'&&t.form.elements.no.dataset.ambil){t.form.elements.no.value='';delete t.form.elements.no.dataset.ambil}});
document.addEventListener('change',v=>{const t=v.target,f=t.form;if(t.dataset.ms!=null&&t.value){const h=t.nextElementSibling;h.value=uniq([...pecah(h.value),t.value]).join('|');t.value='';cip()}
 if(t.name=='gr'&&f){const g=[...S.s.gr.gtuj,...S.s.gr.gdis].find(g=>g.n==t.value);if(g)f.querySelectorAll('.ms').forEach(m=>{const h=m.querySelector('input');if(!/^(ke|lain)$/.test(h.name))return;const O=[...m.querySelector('select').options].map(o=>o.value);h.value=uniq([...pecah(h.value),...g.a.filter(n=>O.includes(n))]).join('|')});cip()}});
document.addEventListener('reset',v=>setTimeout(()=>{v.target.querySelectorAll('.ms input').forEach(h=>h.value='');v.target.querySelectorAll('[data-buang]:not([hidden])').forEach(b=>b.click());cip()}));
document.addEventListener('keydown',v=>{if(v.key!='Escape')return;if($('pindahW')){aksiPindah('tutup');return}if($('msg').firstChild)$('msg').innerHTML='';else if(document.querySelector('#isi .md')){if(S.j)S.j=null;else S.o=S.hp=S.dlg=S.lap=null;draw()}else document.querySelectorAll('.pop[open],#profil[open]').forEach(x=>x.open=false)});
document.addEventListener('click',v=>{const b=v.target.closest('button');if(!v.target.closest('#profil'))$('profil').open=false;document.querySelectorAll('.pop[open]').forEach(p=>{if(!p.contains(v.target))p.open=false});if(!b)return;const D=b.dataset;
 if(D.ok!=null){$('msg').innerHTML='';return}
 if(D.total!=null){const w=b.closest('.tb'),n=[...w.querySelectorAll('tbody tr')].filter(r=>!r.hidden&&r.cells.length>1).length;b.textContent='Total: '+n+' data';return}
 if(D.sta!=null){S.sta=1;draw();return}
 if(D.j!=null){S.j=D.j||null;draw();return}
 if(D.lepas!=null){const h=b.closest('.ms').querySelector('input');h.value=pecah(h.value).filter(v=>v!=D.lepas).join('|');cip();return}
 if(D.lihat!=null){$('isi').querySelector('.pdf').scrollIntoView({block:'center'});return}
 if(D.salin!=null){try{navigator.clipboard.writeText(D.salin).catch(()=>{})}catch{}b.classList.add('ok');b.title='Tersalin';return}
 if(D.buang!=null){const L=b.closest('.lb');L.querySelector('input').value='';b.hidden=true;L.querySelector('.drop').textContent='Klik di sini atau Browse untuk memilih file contoh.';return}
 if(D.buku!=null){S.bk=+D.buku;msg='';draw();scrollTo(0,0);return}
 if(D.or){orPilih=D.or;document.querySelectorAll('[data-or]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('orIsi').innerHTML=kisah(D.or);$('orIsi').scrollIntoView({block:'nearest'});return}
 if(D.ke){const q=$(D.ke);q.scrollIntoView();q.focus({preventScroll:true});return}
 if(D.coba){const[o,r,m]=D.coba.split('|'),a=ada(o);if(!a||!a.h.includes(r)||!akt('akun',o)){b.textContent='Akun '+o+' sedang tidak punya hak akses ini';return}S.p=o;S.in=1;S.r=r;S.bk=0;go(m);msg='';draw();scrollTo(0,0);return}
 if(b.id=='pindah'){S.pd=1;jendelaPindah();return}
 if(D.pd!=null){aksiPindah(D.pd);return}
 if(D.orang){S.p=S.s.akun[D.orang].n;S.in=1;S.r=aku().h[0];go('dash');msg='';draw();scrollTo(0,0)}
 else if(D.keluar!=null){S.in=0;go('dash');msg='';draw();scrollTo(0,0)}
 else if(D.ubah!=null){S.dlg=1;S.o=S.hp=null;msg='';draw()}
 else if(D.peran){S.r=D.peran;go('dash');msg='';draw()}
 else if(b.id=='buka')$('sisi').classList.toggle(innerWidth>760?'off':'on');
 else if(D.menu){go(D.menu);msg='';draw()}
 else if(D.tl){if(D.tl=='Saya Balas')go('regK','b'+D.id);else S.j=D.tl;msg='';draw();scrollTo(0,0)}
 else if(D.hapus){S.hp=D.hapus;msg='';draw()}
 else if(D.o!=null){S.o=D.o||null;if(S.o)scrollTo(0,0);S.j=S.hp=S.dlg=S.lap=null;msg='';if((S.m=='terima'||S.m=='temM')&&S.o){const x=by('masuk',S.o);x.baca=1;x.bc=uniq([...(x.bc||[]),S.p])}const q=S.o&&tlId(S.o);if(q&&q.t.ke==S.p&&S.m==q.t.j)q.t.bc=1;draw()}
 else if(D.contoh!=null){[...b.form.elements].forEach(x=>{if(x.dataset.c&&!x.value)x.value=x.dataset.c})}
 else if(D.file){const L=b.closest('.lb');L.querySelector('input').value=D.file;L.querySelector('.drop').textContent=D.file;L.querySelector('[data-buang]').hidden=false;b.form.querySelector('.err').textContent=''}
 else if(D.nomor!=null){const F=b.form,k=F.elements.k.value,j=F.elements.jenis.value,p=S.s.pn.find(p=>p.j==j);F.querySelector('.err').textContent=!j||!k?'Pilih jenis naskah dan klasifikasi dulu, karena keduanya menentukan nomor surat.':!p?`Penomoran Otomatis untuk ${j} belum dibuat. TU harus membuatnya dulu.`:'';if(k&&p)F.elements.no.dataset.ambil=1,F.elements.no.value=p.v.reduce((s,v,i)=>s.replaceAll(`{V${i+1}}`,v),p.f).replaceAll('{KS}',(F.elements.sifat.value||'B')[0]).replaceAll('{S}',S.s.unit.find(u=>u.n==F.elements.via.value)?.sk||'BU').replaceAll('{K}',k).replaceAll('{N}',p.no).replaceAll('{M}',p.bl=='Arab'?p2(mo+1):rom).replaceAll('{Y}',Y)}
 else if(D.a)run(D.a,{},D.id);
 else if(b.id=='undo'&&S.h.length){S.s=naik({v:3,s:JSON.parse(S.h.pop())}).s;go(S.m);msg='Satu langkah dibatalkan.';draw()}
 else if(b.id=='reset'){const h=[...S.h,JSON.stringify(S.s)];S=start();isiContoh(S.s);S.h=h.slice(-20);msg='';draw();scrollTo(0,0)}});
const centang=x=>x.type=='checkbox'||x.type=='radio',fields=()=>[...document.querySelectorAll('#isi form')].map(f=>[...f.elements].map(x=>centang(x)?x.checked:x.value));
// Pindah laptop: progres dijadikan teks yang bisa disalin
function jendelaPindah(){$('pindahW')?.remove();const w=document.createElement('div');w.id='pindahW';w.className='ov atas';w.innerHTML=`<div class="md" role="dialog" aria-modal="true" aria-label="Pindah ke laptop lain"><h2>Pindah ke laptop lain</h2><p><b>Di laptop ini:</b> klik Salin progres, lalu kirim teksnya ke dirimu sendiri, misalnya lewat WhatsApp atau email.</p><button type="button" class="b" data-pd="salin">Salin progres</button><p></p><p><b>Di laptop satunya:</b> tempel teksnya di sini, lalu klik Pulihkan. Progres di laptop itu akan diganti.</p><label for="pindahT"><span>Teks progres</span><textarea id="pindahT" rows="4" placeholder="Tempel di sini"></textarea></label><p class="err" id="pindahE" role="status"></p><div class="acts r"><button type="button" class="g" data-pd="pulih">Pulihkan</button><button type="button" class="k" data-pd="tutup">Tutup</button></div></div>`;document.body.append(w);w.querySelector('button').focus()}
function aksiPindah(k){const T=$('pindahT'),E=$('pindahE');if(k=='tutup'){S.pd=0;$('pindahW').remove();return}
 if(k=='salin'){const t=JSON.stringify({...S,h:[],pd:0});const gagalS=()=>{T.value=t;T.select();E.textContent='Teksnya ada di kotak. Tekan Ctrl+C untuk menyalin.'};try{navigator.clipboard.writeText(t).then(()=>E.textContent='Progres tersalin.',gagalS)}catch{gagalS()}return}
 let x;try{x=JSON.parse(T.value.trim());if(!x?.s||!Array.isArray(x.s.akun))throw 0;x=naik(x)}catch{E.textContent='Teksnya tidak cocok. Pastikan tersalin lengkap dari awal sampai akhir.';return}
 const lama=S;S={...x,h:[JSON.stringify(lama.s)],in:0,bk:0,pd:0};try{isiContoh(S.s);draw();$('pindahW')?.remove();scrollTo(0,0)}catch(e){S=lama;draw();E.textContent='Teksnya rusak, jadi progres lama tetap dipakai.'}}
const boot=d=>{try{const x=d?.S||JSON.parse(localStorage.getItem(KEY));if(x?.s)S=naik(x)}catch{}isiContoh(S.s);draw();
 if(d?.f)document.querySelectorAll('#isi form').forEach((f,i)=>[...f.elements].forEach((x,j)=>{const q=d.f[i]?.[j];if(q!=null&&x.name)centang(x)?x.checked=q:x.value=q}));cip()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,f:fields()}));
if(LOKAL){fetch('/progres').then(r=>r.json()).catch(()=>null).then(x=>boot(x?.s?{S:x}:null));setInterval(()=>fetch('/hidup',{method:'POST'}).catch(()=>{}),20000);fetch('/hidup',{method:'POST'}).catch(()=>{});addEventListener('pagehide',kirimFile)}
else hot?.ready?hot.ready(boot):boot(hot?.data);
