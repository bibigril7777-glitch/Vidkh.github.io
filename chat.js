import { api, el, run } from './app.js';
import { saving } from './សន្សំសំចៃ.js';
import Emoji from './Emoji.js';
import Upload, { uploadFile } from './Upload.js';
const show = m => {
  const row = el('article', {}, el('b', {}, m.name + ': '), m.text);
  if (m.file) row.append(m.kind === 'image' ? el('img', { src: m.file, style: 'max-width:100%' })
    : m.kind === 'video' ? el('video', { src: m.file, controls: true })
    : m.kind === 'audio' ? el('audio', { src: m.file, controls: true })
    : el('a', { href: m.file, download: m.fileName }, '📎 ' + m.fileName));
  return row;
};
export default async box => {
  const list = el('div'), seen = new Set(), up = Upload();
  const input = el('textarea', { placeholder: 'សរសេរសារ...', maxLength: 50000 });
  const load = async () => (await api('messages')).forEach(m => { if (!seen.has(m.id)) { seen.add(m.id); list.append(show(m)); } });
  const post = async (text, f) => { await api('messages', { text, file: f?.url, kind: f?.kind, fileName: f?.name }); await load(); };
  const send = el('button', {}, 'ផ្ញើ');
  send.onclick = run(async () => { await post(input.value, await up.send()); input.value = ''; up.node.value = ''; });
  let rec;
  const voice = el('button', {}, '🎤 ថតសំឡេង');
  voice.onclick = run(async () => {
    if (rec?.state === 'recording') return rec.stop();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const parts = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = run(async () => {
      stream.getTracks().forEach(t => t.stop()); voice.textContent = '🎤 ថតសំឡេង';
      await post('', await uploadFile(new Blob(parts, { type: rec.mimeType })));
    });
    rec.start(); voice.textContent = '⏹️ ឈប់ ហើយផ្ញើ';
  });
  box.append(list, input, Emoji(input), up.node, send, ' ', voice);
  await load();
  const timer = setInterval(() => {
    if (!box.isConnected) return clearInterval(timer);
    if (!document.hidden && navigator.onLine) load().catch(() => {});
  }, saving() ? 15000 : 3000);
};
