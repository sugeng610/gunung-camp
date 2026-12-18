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
