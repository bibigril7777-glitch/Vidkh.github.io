import { el } from './app.js';
import { saving, shrink } from './សន្សំសំចៃ.js';
export async function uploadFile(file) {
  if (saving()) file = await shrink(file);
  const form = new FormData();
  form.append('file', new Blob([file], { type: file.type.split(';')[0] }), file.name || 'voice');
  const res = await fetch('/api/upload', { method: 'POST', headers: { authorization: localStorage.token || '' }, body: form });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  const kind = /\.(jpg|png|webp|gif)$/.test(data.url) ? 'image' : /\.(mp4|webm|mov)$/.test(data.url) ? 'video' : /\.(weba|m4a|ogg)$/.test(data.url) ? 'audio' : 'file';
  return { url: data.url, kind, name: file.name || '' };
}
export default function Upload(accept) {
  const node = el('input', { type: 'file' });
  if (accept) node.accept = accept;
  return { node, send: async () => node.files[0] ? uploadFile(node.files[0]) : null };
}
