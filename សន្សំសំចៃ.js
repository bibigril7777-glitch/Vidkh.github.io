import { el, render } from './app.js';
export const saving = () => localStorage.saver === '1';

// មិនទាញរូប/វីដេអូ រហូតដល់អ្នកប្រើចុច
export function lighten(tag, props, node) {
  if (saving() && tag === 'img') {
    const { src, ...rest } = props;
    Object.assign(node, rest, { alt: '🖼️ ចុចដើម្បីមើលរូប' });
    node.addEventListener('click', () => { node.src = src; }, { once: true });
    return node;
  }
  Object.assign(node, props);
  if (saving() && (tag === 'video' || tag === 'audio')) node.preload = 'none';
  return node;
}

// បង្រួមរូបថតមុនបង្ហោះ
export async function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const img = await createImageBitmap(file);
  const k = Math.min(1, 1280 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = img.width * k; canvas.height = img.height * k;
  const g = canvas.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height);
  g.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.7));
  return blob && blob.size < file.size ? new File([blob], 'photo.jpg', { type: blob.type }) : file;
}

export default box => box.append(
  el('p', {}, saving() ? '✅ កំពុងសន្សំសំចៃ' : 'បិទ'),
  el('button', { onclick: () => { localStorage.saver = saving() ? '0' : '1'; render(); } }, saving() ? 'បិទ' : 'បើកសន្សំសំចៃ'),
  el('ul', {}, ...['រូបថតបង្ហាញតែពេលចុច', 'វីដេអូមិនទាញទុកមុន', 'បង្រួមរូបថតមុនបង្ហោះ', 'ទាញសារថ្មីរៀងរាល់ 15 វិនាទី'].map(t => el('li', {}, t))));
