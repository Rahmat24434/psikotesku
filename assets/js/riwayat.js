// Riwayat latihan disimpan di perangkat (localStorage), paling banyak 30 per tes.
const K = (tes) => 'psikotesku:riwayat:' + tes;
export function muat(tes) { try { return JSON.parse(localStorage.getItem(K(tes)) || '[]') || []; } catch (e) { return []; } }
export function tambah(tes, data) {
  const r = muat(tes), x = { waktu: new Date().toISOString(), ...data };
  r.unshift(x);
  try { localStorage.setItem(K(tes), JSON.stringify(r.slice(0, 30))); } catch (e) { /* abaikan */ }
  try { window.dispatchEvent(new CustomEvent('psikotesku:hasil', { detail: { tes, data: x } })); } catch (e) { /* abaikan */ }
  return r;
}
export function hapus(tes) { try { localStorage.removeItem(K(tes)); } catch (e) { /* abaikan */ } }
export function tanggal(iso) {
  const d = new Date(iso);
  const b = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return d.getDate() + ' ' + b[d.getMonth()] + ' ' + String(d.getHours()).padStart(2, '0') + '.' + String(d.getMinutes()).padStart(2, '0');
}
