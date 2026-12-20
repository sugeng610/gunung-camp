window.GC = {
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  para(s) { return GC.esc(s).split(/\n{2,}/).map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>').join(''); },
  tgl: ms => new Date(ms).toLocaleDateString('id-ID', { dateStyle: 'long' }),
  async api(url, opt) {
    const r = await fetch(url, opt); const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Gagal, coba lagi.');
    return j;
  },
  post: (url, data) => GC.api(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }),
  token: f => (f.querySelector('[name=cf-turnstile-response]') || {}).value || '',
  reset() { try { turnstile.reset(); } catch (e) {} },
  async kecil(file) {
    const img = await createImageBitmap(file); const k = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    for (const q of [0.8, 0.65, 0.5, 0.4]) {
      const b = await new Promise(r => c.toBlob(r, 'image/webp', q));
      if (b && b.type === 'image/webp' && b.size < 480 * 1024) return b;
    }
    throw new Error('Foto terlalu besar. Pilih foto lain.');
  },
  async lapor(tipe, id) {
    if (!confirm('Laporkan konten ini?')) return;
    try { await GC.post('/api/laporan', { tipe, id }); alert('Terima kasih, laporan diterima.'); } catch (e) { alert(e.message); }
  },
  info: (n, t) => { n.textContent = t; }
};

GC.cuaca = {
  zona: { WIB: 'Asia/Jakarta', WITA: 'Asia/Makassar', WIT: 'Asia/Jayapura' },
  async muat(adm4) { const u = '/api/cuaca?adm4=' + encodeURIComponent(adm4); try { return await GC.api(u); } catch (e) { await new Promise(r => setTimeout(r, 2500)); return GC.api(u); } },
  sekarang(z) {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: GC.cuaca.zona[z] || 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
  },
  tglIndo: s => new Date(s.slice(0, 10) + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }),
  vs(v) { if (v === '' || v == null) return '-'; if (typeof v === 'number') return (v >= 100 ? Math.round(v / 100) / 10 : v) + ' km'; return GC.esc(v) + (/km|m$/i.test(String(v)) ? '' : ' km'); },
  buruk: h => h.some(e => /petir|lebat/i.test(e.d || '')),
  baris: (e, z, vs) => '<tr><td>' + e.w.slice(11, 16) + ' ' + z + '</td><td>' + (e.img ? '<img src="' + GC.esc(e.img) + '" alt="" width="24" height="24" style="vertical-align:middle;border-radius:0"> ' : '') + GC.esc(e.d) + '</td><td>' + e.t + '°C</td><td>' + e.hu + '%</td><td>' + e.ws + ' km/j ' + GC.esc(e.wd || '') + '</td><td>' + (e.tcc != null ? e.tcc + '%' : '-') + '</td>' + (vs ? '<td>' + GC.cuaca.vs(e.vs) + '</td>' : '') + '</tr>',
  tabel(rows, z) {
    const vs = rows.some(e => e.vs !== '' && e.vs != null);
    return '<table><thead><tr><th>Jam</th><th>Cuaca</th><th>Suhu</th><th>Lembap</th><th>Angin</th><th>Awan</th>' + (vs ? '<th>Jarak pandang</th>' : '') + '</tr></thead><tbody>' + rows.map(e => GC.cuaca.baris(e, z, vs)).join('') + '</tbody></table>';
  }
};

GC.wilayah = {
  zona: p => ['81', '82', '91', '92', '93', '94', '95', '96'].includes(p) ? 'WIT' : ['51', '52', '53', '63', '64', '65', '71', '72', '73', '74', '75', '76'].includes(p) ? 'WITA' : 'WIB',
  isi(sel, arr, label) { sel.innerHTML = '<option value="">' + label + '</option>' + arr.map(x => '<option value="' + x[0] + '">' + GC.esc(x[1]) + '</option>').join(''); sel.disabled = !arr.length; },
  async pasang(sp, sk, sc, sd, onDesa) {
    const W = GC.wilayah; let wil = [];
    W.isi(sp, await (await fetch('/wilayah/prov.json')).json(), 'Provinsi…');
    sp.onchange = async () => { W.isi(sk, [], 'Kabupaten/Kota…'); W.isi(sc, [], 'Kecamatan…'); W.isi(sd, [], 'Desa/Kelurahan…'); if (!sp.value) return;
      wil = await (await fetch('/wilayah/' + sp.value + '.json')).json(); W.isi(sk, wil.map(k => [k[0], k[1]]), 'Kabupaten/Kota…'); };
    sk.onchange = () => { W.isi(sc, [], 'Kecamatan…'); W.isi(sd, [], 'Desa/Kelurahan…'); const k = wil.find(x => x[0] === sk.value); if (k) W.isi(sc, k[2].map(c => [c[0], c[1]]), 'Kecamatan…'); };
    sc.onchange = () => { W.isi(sd, [], 'Desa/Kelurahan…'); const k = wil.find(x => x[0] === sk.value), c = k && k[2].find(x => x[0] === sc.value); if (c) W.isi(sd, c[2], 'Desa/Kelurahan…'); };
    sd.onchange = () => { if (sd.value) onDesa(sd.value, W.zona(sd.value.slice(0, 2))); };
  }
};
