import { api, el, run, render } from './app.js';
const loadHls = () => window.Hls ? Promise.resolve() : new Promise((ok, no) =>
  document.head.append(el('script', { src: 'https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js', onload: ok, onerror: no })));
let hls;
export default async box => {
  hls?.destroy();
  const list = await api('iptv');
  const video = el('video', { controls: true, playsInline: true });
  const name = el('input', { placeholder: 'ឈ្មោះប៉ុស្តិ៍' }), url = el('input', { placeholder: 'តំណ .m3u8' });
  const store = async items => { await api('iptv', items, 'PUT'); await render(); };
  const start = c => run(async () => {
    hls?.destroy();
    if (video.canPlayType('application/vnd.apple.mpegurl')) video.src = c.url;
    else { await loadHls(); hls = new Hls(); hls.loadSource(c.url); hls.attachMedia(video); }
    await video.play();
  });
  box.append(video, name, url,
    el('button', { onclick: run(() => {
      if (!/^https?:\/\/\S+\.m3u8(\?\S*)?$/i.test(url.value.trim())) throw new Error('តំណត្រូវជា .m3u8');
      return store([...list, { name: name.value || 'ប៉ុស្តិ៍ ' + (list.length + 1), url: url.value.trim() }]);
    }) }, 'រក្សាទុក'),
    ...list.map((c, i) => el('article', {}, el('button', { onclick: start(c) }, '▶️ ' + c.name), ' ',
      el('button', { onclick: run(() => store(list.filter((_, n) => n !== i))) }, 'លុប'))));
};
