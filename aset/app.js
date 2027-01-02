// Menu Produk: hover membuka daftar produk di desktop, ketuk membuka
// daftar produk di HP. Klik tautan produk membuka halaman produk itu.
(function(){
  var wrap=document.querySelector('.nav-produk'); if(!wrap) return;
  var btn=wrap.querySelector('.nav-produk-btn');
  function tutup(){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false');}
  btn.addEventListener('click',function(e){
    e.stopPropagation();
    var buka=!wrap.classList.contains('open');
    wrap.classList.toggle('open',buka);
    btn.setAttribute('aria-expanded',buka?'true':'false');
  });
  document.addEventListener('click',function(e){if(!wrap.contains(e.target))tutup();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')tutup();});
  wrap.querySelectorAll('.nav-produk-menu a').forEach(function(a){a.addEventListener('click',tutup);});
})();
// Kalkulator harga Lima Kata Production. Hanya berjalan di halaman harga (ada #calc-form).
(function(){
  var form=document.getElementById('calc-form'); if(!form) return;
  var kota=document.getElementById('calc-kota'), rincian=document.getElementById('rincian'),
      totalEl=document.getElementById('total-akhir'), gensetHarga=document.getElementById('genset-harga'),
      waBtn=document.getElementById('wa-calc'), waTeks=document.getElementById('wa-calc-teks'),
      copyBtn=document.getElementById('copy-rab');
  var rabText='';
  // Transport mengikuti tabel Global persis per kategori (Masdan 10 Des 2026
  // 14:07 WIB: "ikuti saja global", pemetaan kota terdekat dibatalkan).
  // Pilihan kota mengikuti kategori aktif; lintas kategori = gabungan kota
  // kategori terpilih, kategori yang kotanya tidak ada di tabelnya tampil
  // tanya WhatsApp untuk kategori itu saja.
  var transport={
    led:{label:'LED',biaya:{'Jakarta':0,'Jakarta Pusat':0,'Jakarta Selatan':0,'Jakarta Barat':0,'Jakarta Timur':0,'Jakarta Utara':0,'Bekasi':360000,'Depok':360000,'Bintaro':360000,'Tangerang':360000,'Bogor':360000,'Serang':480000,'Karawang':480000}},
    proyektor:{label:'Proyektor',biaya:{'Jakarta':0,'Jakarta Pusat':0,'Jakarta Selatan':0,'Jakarta Barat':0,'Jakarta Timur':0,'Jakarta Utara':0,'Bintaro':130000,'Tangerang':130000,'BSD':130000,'Bekasi':130000,'Bogor':260000,'Sentul':260000,'Karawang':260000}},
    tv:{label:'TV',biaya:{'Jakarta':260000,'Jakarta Pusat':260000,'Jakarta Selatan':260000,'Jakarta Barat':260000,'Jakarta Timur':260000,'Jakarta Utara':260000,'Bekasi':390000,'Tangerang':390000,'Bintaro':390000,'Cikarang':390000,'Depok':390000,'Bogor':520000,'Sentul':520000,'Serang':520000}}
  };
  var urutanKota=['Jakarta','Jakarta Pusat','Jakarta Selatan','Jakarta Barat','Jakarta Timur','Jakarta Utara','Bekasi','Depok','Bintaro','Tangerang','Bogor','Sentul','Serang','Karawang','Cikarang','BSD'];
  var katAktif=null, tabAktif=null;
  // Ketentuan mengikuti tab aktif (Masdan 10 Des 2026 14:16 WIB): tab
  // Digital Signage tidak menampilkan ketentuan proyektor, dan seterusnya.
  // Blok ketentuan sumbernya di HTML; yang tidak aktif dikeluarkan dari DOM
  // supaya teks ketentuan benar-benar hanya kategori aktif. Tanpa tab aktif
  // semua blok tampil berjudul kategorinya masing-masing.
  var ketIsi=document.getElementById('ketentuan-isi'),
      ketJudul=document.getElementById('ketentuan-judul'),
      ketBlok=ketIsi?[].slice.call(ketIsi.querySelectorAll('[data-ketentuan]')):[],
      noteTangga=document.getElementById('calc-note-tangga'),
      noteKetentuan=document.getElementById('calc-note-ketentuan'),
      catatanHasil=document.getElementById('catatan-hasil');
  var ketTeks={
    led:{judul:'Ketentuan sewa LED Videotron',
      note:'Total kalkulator belum termasuk uang muka (DP) sebesar 50% dari total harga pesanan. Biaya genset LED belum masuk total kalkulator. Biaya genset masuk total kalkulator bila Anda memilih gensetnya. Rincian ketentuan LED ada di bagian Ketentuan Sewa di bawah kalkulator ini.',
      ekor:'Lama pemakaian LED kami konfirmasi kepada Anda waktu chat.'},
    proyektor:{judul:'Ketentuan sewa Proyektor + Layar',
      note:'Total kalkulator belum termasuk uang muka (DP) sebesar 50% dari total harga pesanan. Total itu juga belum termasuk biaya pasang sehari sebelum acara. Anda memakai paket proyektor dan layar ini 8 jam per hari. Rincian ketentuannya ada di bagian Ketentuan Sewa di bawah kalkulator ini.',
      ekor:'Anda memakai paket proyektor dan layar ini 8 jam per hari.'},
    tv:{judul:'Ketentuan sewa TV LED & Touchscreen',
      note:'Total kalkulator belum termasuk uang muka (DP) sebesar 50% dari total harga pesanan. Total itu juga belum termasuk biaya pasang TV sehari sebelum acara. Rincian ketentuannya ada di bagian Ketentuan Sewa di bawah kalkulator ini.',
      ekor:'Lama pemakaian TV kami konfirmasi kepada Anda waktu chat.'},
    signage:{judul:'Ketentuan sewa Digital Signage',
      note:'Total kalkulator belum termasuk uang muka (DP) sebesar 50% dari total harga pesanan. Total itu juga belum termasuk biaya pasang Digital Signage sehari sebelum acara. Rincian ketentuannya ada di bagian Ketentuan Sewa di bawah kalkulator ini.',
      ekor:'Lama pemakaian Digital Signage kami konfirmasi kepada Anda waktu chat.'}
  };
  var catatanAwal=catatanHasil?catatanHasil.textContent.replace(/Lama pemakaian barang kami konfirmasi kepada Anda waktu chat\.$/,''):'';
  function syncKetentuan(){
    var t=tabAktif?ketTeks[tabAktif]:null;
    if(ketIsi){
      ketBlok.forEach(function(b){
        var h=b.querySelector('h3'); if(h)h.hidden=!!t;
        if(!t||b.dataset.ketentuan===tabAktif)ketIsi.appendChild(b); else if(b.parentNode)b.parentNode.removeChild(b);
      });
    }
    if(ketJudul)ketJudul.textContent=t?t.judul:'Ketentuan sewa Lima Kata Production';
    if(noteTangga)noteTangga.hidden=tabAktif!=='led';
    if(noteKetentuan)noteKetentuan.textContent=t?t.note:'Total kalkulator belum termasuk uang muka (DP) sebesar 50% dari total harga pesanan. Total itu juga belum termasuk biaya pasang sehari sebelum acara. Rincian ketentuannya ada di bagian Ketentuan Sewa di bawah kalkulator ini. Ketentuan yang tampil berubah menurut kategori yang Anda buka.';
    if(catatanHasil)catatanHasil.textContent=catatanAwal+(t?t.ekor:'Lama pemakaian barang kami konfirmasi kepada Anda waktu chat.');
  }
  function syncKota(items,adaBaru){
    var terpilih=[]; items.forEach(function(el){if(terpilih.indexOf(el.dataset.kat)<0)terpilih.push(el.dataset.kat);});
    var kats;
    if(terpilih.length>=2) kats=terpilih;
    else if(katAktif) kats=[katAktif];
    else if(terpilih.length) kats=terpilih;
    else kats=['led','proyektor','tv'];
    var kotaAda=urutanKota.filter(function(k){return kats.some(function(kat){
      return Object.prototype.hasOwnProperty.call(transport[kat].biaya,k);});});
    var sekarang=[].slice.call(kota.options).map(function(o){return o.value;}).join('|');
    if(sekarang===kotaAda.join('|'))return;
    var dipilih=kota.value; kota.innerHTML='';
    kotaAda.forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=k;kota.appendChild(o);});
    kota.value=kotaAda.indexOf(dipilih)>=0?dipilih:'Jakarta';
  }
  function rupiah(n){return 'Rp'+n.toLocaleString('id-ID');}
  function baris(nama,nilai,kelas){var li=document.createElement('li'),a=document.createElement('span'),b=document.createElement('span');
    a.className='nama';a.textContent=nama;b.className='nilai'+(kelas?' '+kelas:'');b.textContent=nilai;
    li.appendChild(a);li.appendChild(b);return li;}
  function update(){
    var items=[].slice.call(form.querySelectorAll('.calc-item:checked'));
    var qtyItems=[].slice.call(form.querySelectorAll('.calc-qty')).map(function(el){
      var n=Math.floor(Number(el.value)); if(!isFinite(n)||n<0)n=0;
      return {el:el,jumlah:n};}).filter(function(x){return x.jumlah>0;});
    var ledItems=items.filter(function(el){return el.dataset.kat==='led';});
    syncKota(items,qtyItems.length>0);
    var besar=ledItems.some(function(el){return el.dataset.paket>='D';});
    var total=0, garis=[];
    rincian.innerHTML='';
    if(items.length===0&&qtyItems.length===0) rincian.appendChild(baris('Belum ada barang yang dipilih','—'));
    items.forEach(function(el){var h=parseInt(el.dataset.harga,10);total+=h;
      rincian.appendChild(baris(el.dataset.nama,rupiah(h)));garis.push('- '+el.dataset.nama+': '+rupiah(h));});
    qtyItems.forEach(function(x){var h=parseInt(x.el.dataset.harga,10),sub=h*x.jumlah;total+=sub;
      rincian.appendChild(baris(x.el.dataset.nama+' × '+x.jumlah+' unit',rupiah(sub)));
      garis.push('- '+x.el.dataset.nama+': '+x.jumlah+' unit × '+rupiah(h)+' = '+rupiah(sub));});
    ['led','proyektor','tv'].forEach(function(kat){
      if(!items.some(function(el){return el.dataset.kat===kat;}))return;
      var t=transport[kat],label=t.label;
      if(kat==='tv'){var tabTv=items.filter(function(el){return el.dataset.kat==='tv';})
        .map(function(el){return el.dataset.tab||'tv';});
        label=tabTv.indexOf('tv')>=0&&tabTv.indexOf('signage')>=0?'TV & Digital Signage':
          (tabTv.indexOf('signage')>=0?'Digital Signage':'TV');}
      var nama='Biaya pasang & transport '+label+' ('+kota.value+')';
      if(Object.prototype.hasOwnProperty.call(t.biaya,kota.value)){
        var biaya=t.biaya[kota.value];total+=biaya;
        rincian.appendChild(baris(nama,biaya===0?'Rp0 — tidak ada biaya pasang dan transport':rupiah(biaya),biaya===0?'gratis':''));
        garis.push('- '+nama+': '+rupiah(biaya));
      }else{
        rincian.appendChild(baris(nama,'tanya lewat WhatsApp — belum masuk total kalkulator','gratis'));
        garis.push('- '+nama+': tanya lewat WhatsApp — belum masuk total kalkulator');
      }});
    if(ledItems.length>0){
      var level=form.querySelector('input[name="level"]:checked');
      if(level&&level.value==='tinggi'){var bl=besar?2400000:1800000;total+=bl;
        rincian.appendChild(baris('Tatakan tinggi 1,5m / 2m',rupiah(bl)));garis.push('- Tatakan tinggi 1,5m / 2m: '+rupiah(bl));}
      // Level gratis tidak ditulis di rincian/WhatsApp: isinya hanya barang
      // yang diceklist + optional tercentang + kota + transport + total.
    }
    var hargaGenset=besar?3600000:3000000; gensetHarga.textContent=rupiah(hargaGenset);
    [].slice.call(form.querySelectorAll('.calc-optional:checked')).forEach(function(el){
      var h=el.id==='calc-genset'?hargaGenset:parseInt(el.dataset.harga,10);total+=h;
      rincian.appendChild(baris(el.dataset.nama,h===0?'Gratis':rupiah(h),h===0?'gratis':''));
      garis.push('- '+el.dataset.nama+': '+(h===0?'Gratis':rupiah(h)));});
    totalEl.textContent=rupiah(total);
    rabText = (items.length===0&&qtyItems.length===0) ? '' :
      'RINCIAN RAB — Lima Kata Production\\nKota acara: '+kota.value+'\\n\\n'+garis.join('\\n')+'\\n\\nTotal perkiraan tarif satuan: '+rupiah(total)+'\\nCatatan: perkiraan tarif standar 1 unit/1 hari. Paket multi-hari/banyak unit ditanyakan via WhatsApp.';
    if(copyBtn){copyBtn.disabled = items.length===0&&qtyItems.length===0; copyBtn.classList.toggle('disabled', copyBtn.disabled);}
    if(typeof updateBadge==='function')updateBadge();
    if(items.length===0&&qtyItems.length===0){
      waBtn.removeAttribute('href');waBtn.classList.add('disabled');waBtn.setAttribute('aria-disabled','true');
      waTeks.textContent='Minta Harga Lebih Hemat & Cek Jadwal (WA)';
    }else{
      var teks='Halo Lima Kata Production, saya mau tanya sewa untuk acara saya.\n'
        +'Kota acara: '+kota.value+'\n'
        +'Rincian dari kalkulator harga:\n'+garis.join('\n')+'\n'
        +'Total dari kalkulator: '+rupiah(total)+'\n'
        +'Tolong beri info barangnya tersedia atau tidak. Tolong kirim juga penawaran harga rincinya. Terima kasih.';
      waBtn.href='https://wa.me/6282260605301?text='+encodeURIComponent(teks);
      waBtn.classList.remove('disabled');waBtn.removeAttribute('aria-disabled');
      waTeks.textContent='Minta Harga Lebih Hemat & Cek Jadwal (WA)';
    }
  }
  // Tombol kategori: klik membuka panel kategori itu saja di bawah tombol,
  // klik tombol aktif lagi menutupnya (toggle). Checklist di panel lain tetap
  // tercentang dan tetap terhitung, penanda jumlah tampil di tombolnya.
  var katBtns=[].slice.call(form.querySelectorAll('.kat-btn'));
  katBtns.forEach(function(btn){
    btn.addEventListener('click',function(){
      var panel=document.getElementById(btn.dataset.panel), buka=panel.hidden;
      katBtns.forEach(function(b){document.getElementById(b.dataset.panel).hidden=true;
        b.setAttribute('aria-expanded','false');b.setAttribute('aria-pressed','false');});
      katAktif=buka?btn.dataset.kat:null;
      tabAktif=buka?btn.dataset.panel.replace('panel-',''):null;
      syncKetentuan();
      if(buka){panel.hidden=false;btn.setAttribute('aria-expanded','true');btn.setAttribute('aria-pressed','true');}
      update();
    });
  });
  function updateBadge(){
    katBtns.forEach(function(btn){
      var panel=document.getElementById(btn.dataset.panel),
          n=panel.querySelectorAll('.calc-item:checked,.calc-optional:checked').length
            +[].slice.call(panel.querySelectorAll('.calc-qty')).filter(function(el){return Math.floor(Number(el.value))>0;}).length,
          badge=btn.querySelector('.kat-badge');
      badge.hidden=n===0; badge.textContent=n;
      badge.setAttribute('aria-label',n+' barang terpilih');
    });
  }
  syncKetentuan();
  var katParam=new URLSearchParams(location.search).get('kategori');
  if(katParam){var btnParam=form.querySelector('.kat-btn[data-panel="panel-'+katParam+'"]');
    if(btnParam){if(katParam!=='led'){var ledAwal=form.querySelector('.calc-item[data-kat="led"]:checked');
      if(ledAwal)ledAwal.checked=false;}
      btnParam.click();}}
  form.addEventListener('input',update);form.addEventListener('change',update);
  form.addEventListener('submit',function(e){e.preventDefault();});
  if(copyBtn){copyBtn.addEventListener('click',function(){
    if(!rabText){return;}
    var btn=this; var orig='Salin Rincian RAB';
    function selesai(){btn.textContent='Rincian RAB Tersalin ✓';setTimeout(function(){btn.textContent=orig;},2500);}
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(rabText).then(selesai).catch(function(){
        var ta=document.createElement('textarea');ta.value=rabText;ta.style.position='fixed';ta.style.opacity='0';
        document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);selesai();
      });
    }else{
      var ta=document.createElement('textarea');ta.value=rabText;ta.style.position='fixed';ta.style.opacity='0';
      document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);selesai();
    }
  });}
  update();
})();
// Pilihan admin WhatsApp (Masdan 16 Des 2026): tombol Chat WhatsApp tetap
// satu, klik membuka pilihan Admin 1 atau Admin 2, lalu chat terbuka ke
// nomor pilihan dengan teks awal yang sama. Nomor tidak tampil sebagai tulisan.
(function(){
  var admin=[{label:'Admin 1',nomor:'6285695934949'},{label:'Admin 2',nomor:'6282260605301'}];
  var ikon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
  var lapis=document.createElement('div');
  lapis.className='wa-pilih-lapis'; lapis.hidden=true;
  lapis.innerHTML='<div class="wa-pilih" role="dialog" aria-modal="true" aria-label="Pilih admin WhatsApp">'
    +'<button type="button" class="wa-pilih-tutup" aria-label="Tutup">&times;</button>'
    +'<p class="wa-pilih-judul">Chat dengan admin kami</p>'
    +'<p class="wa-pilih-sub">Pilih admin yang mau Anda hubungi.</p>'
    +admin.map(function(a){return '<a class="btn btn-wa wa-pilih-btn" data-nomor="'+a.nomor+'" target="_blank" rel="noopener">'+ikon+'Chat '+a.label+'</a>';}).join('')
    +'</div>';
  document.body.appendChild(lapis);
  var terakhir=null;
  function tutup(){lapis.hidden=true; if(terakhir) terakhir.focus();}
  lapis.querySelector('.wa-pilih-tutup').addEventListener('click',tutup);
  lapis.addEventListener('click',function(e){if(e.target===lapis) tutup();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lapis.hidden) tutup();});
  lapis.querySelectorAll('.wa-pilih-btn').forEach(function(b){b.addEventListener('click',function(){lapis.hidden=true;});});
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href*="wa.me/"]');
    if(!a||a.classList.contains('wa-pilih-btn')||a.classList.contains('disabled')) return;
    e.preventDefault(); terakhir=a;
    var teks=''; try{teks=new URL(a.href).search;}catch(err){}
    lapis.querySelectorAll('.wa-pilih-btn').forEach(function(b){
      b.href='https://wa.me/'+b.dataset.nomor+teks;
    });
    lapis.hidden=false;
    lapis.querySelector('.wa-pilih-btn').focus();
  });
})();
