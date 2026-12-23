import { api, el, run, render } from './app.js';
import Upload from './Upload.js';
import Emoji from './Emoji.js';
export function postCard(p) {
  const card = el('article', {}, el('b', {}, p.name), el('p', {}, p.text));
  if (p.video) card.append(el('video', { src: p.video, controls: true, playsInline: true, preload: 'metadata' }));
  if (p.image) card.append(el('img', { src: p.image, alt: '', loading: 'lazy', style: 'max-width:100%' }));
  const like = el('button', {}, `${p.liked ? '❤️' : '🤍'} ${p.likes}`);
  like.onclick = run(async () => { await api(`posts/${p.id}/like`, {}); await render(); });
  p.comments?.forEach(c => card.append(el('p', {}, el('b', {}, c.name + ': '), c.text)));
  const comment = el('input', { placeholder: 'សរសេរមតិ...', maxLength: 1000 });
  const share = async () => {
    const data = { title: 'បណ្តាញសង្គមខ្មែរ', text: p.text, url: p.video || p.image ? new URL(p.video || p.image, location.origin).href : location.origin };
    if (navigator.share) return navigator.share(data).catch(() => {});
    prompt('ចម្លងតំណនេះ', data.url);
  };
  card.querySelector('video')?.addEventListener('play', () => api('view', {}).catch(() => {}));
  card.querySelector('img')?.addEventListener('click', () => api('view', {}).catch(() => {}));
  card.append(like, ' ', el('button', { onclick: share }, '↗️ ចែករំលែក'), comment,
    el('button', { onclick: run(async () => { await api(`posts/${p.id}/comment`, { text: comment.value }); await render(); }) }, '💬 មតិ'));
  return card;
}
export default async box => {
  const posts = await api('posts');
  const input = el('textarea', { placeholder: 'តើអ្នកកំពុងគិតអ្វី?' });
  const video = el('input', { placeholder: 'តំណវីដេអូ .mp4 (មិនចាំបាច់)' });
  const up = Upload('image/*,video/*');
  const send = el('button', {}, 'ផុស');
  send.onclick = run(async () => { send.disabled = true;
    try {
      const file = await up.send();
      if (file?.kind === 'file' || file?.kind === 'audio') throw new Error('ជ្រើសបានតែរូបថត ឬវីដេអូ');
      await api('posts', { text: input.value, video: file?.kind === 'video' ? file.url : video.value, image: file && file.kind === 'image' ? file.url : '' });
    } finally { send.disabled = false; }
    await render(); });
  box.append(input, Emoji(input), up.node, video, send, ...posts.map(postCard));
};
