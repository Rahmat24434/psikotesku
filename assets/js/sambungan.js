// Menyambungkan laptop pengajar dan HP peserta secara langsung (WebRTC) lewat kode pendek.
// Server PeerJS hanya mempertemukan perangkatnya; nama dan nilai berjalan langsung antarperangkat.
const skrip = {};
export function muat(nama, ada) {
  if (window[ada]) return Promise.resolve(window[ada]);
  return (skrip[nama] = skrip[nama] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL(`../lib/${nama}`, import.meta.url).href; s.onload = () => ok(window[ada]); s.onerror = () => { delete skrip[nama]; s.remove(); no(new Error('Komponennya gagal dimuat. Periksa internetmu.')); }; document.head.append(s); }));
}
const pesan = (e) => { const t = e && e.type, o = new Error(t === 'peer-unavailable' ? 'Kodenya tidak ditemukan. Pastikan kelasnya sudah dibuka.' : t === 'browser-incompatible' ? 'Browser ini belum bisa menyambung. Coba Chrome, Edge, Firefox, atau Safari versi baru.' : t === 'unavailable-id' ? 'Kodenya sedang dipakai.' : 'Tidak bisa tersambung. Periksa internet di kedua perangkat, lalu coba lagi.'); o.type = t; return o; };
export async function buka(id) {
  const Peer = await muat('peerjs.min.js', 'Peer');
  return new Promise((ok, no) => {
    const p = new Peer(id, { debug: 0, ...(window.PSIKO_PEER || {}) }), t = setTimeout(() => { p.destroy(); no(pesan({})); }, 15000);
    p.once('open', () => { clearTimeout(t); p.siap = true; ok(p); });
    p.on('error', (e) => { if (!p.siap) { clearTimeout(t); p.destroy(); no(pesan(e)); } });
    p.on('disconnected', () => { if (p.siap && !p.destroyed) setTimeout(() => { if (!p.destroyed && p.disconnected) try { p.reconnect(); } catch (e) { /* server sibuk */ } }, 2000); });
  });
}
export async function ikut(id) {
  const p = await buka(undefined);
  return new Promise((ok, no) => {
    const c = p.connect(id, { reliable: true, serialization: 'raw' }), t = setTimeout(() => gagal({}), 20000);
    const gagal = (e) => { clearTimeout(t); p.destroy(); no(pesan(e)); };
    p.on('error', (e) => { if (!c.open) gagal(e); });
    c.on('open', () => { clearTimeout(t); ok({ peer: p, conn: c }); });
  });
}
export const kirim = (c, o) => { try { if (c && c.open) { c.dataChannel.send(JSON.stringify(o)); return true; } } catch (e) { /* sudah putus */ } return false; };
export const baca = (x) => { try { return typeof x === 'string' ? JSON.parse(x) : null; } catch (e) { return null; } };
export const kodeBaru = () => String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));
export async function qr(teks) { const q = (await muat('qrcode.js', 'qrcode'))(0, 'M'); q.addData(teks); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 2} ${r + 2}h1v1h-1z`; return `<svg viewBox="0 0 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="Kode QR untuk masuk kelas"><path d="M0 0h${n + 4}v${n + 4}H0z" fill="#fff"/><path d="${d}" fill="#22252A"/></svg>`; }
