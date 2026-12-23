import Home from './Home.js';
import Feed from './Feed.js';
import Reels from './Reels.js';
import Message from './chat.js';
import Account from './Account.js';
import Setting from './settings.js';
import About from './about.js';
import Version from './Version.js';
import Iptv from './Iptv.js';
import Mission from './បេសកកម្ម.js';
import Key from './Key.js';
import Register from './ចុះឈ្មោះ.js';
import Clock from "./O'clock.js";
import Saver, { lighten } from './សន្សំសំចៃ.js';
import copyright from './Copyright.js';

const pages = { home: ['ទំព័រដើម', Home], feed: ['ព័ត៌មាន', Feed], reels: ['Reels', Reels],
  message: ['សារ', Message], account: ['គណនី', Account], key: ['Key', Key], register: ['ចុះឈ្មោះ', Register], clock: ['ម៉ោង', Clock], saver: ['សន្សំសំចៃ', Saver], setting: ['ការកំណត់', Setting],
  iptv: ['IPTV', Iptv], mission: ['បេសកកម្ម', Mission], about: ['អំពី', About], version: ['ជំនាន់', Version] };

export async function api(path, body, method) {
  const res = await fetch('/api/' + path, {
    method: method || (body ? 'POST' : 'GET'),
    headers: { 'Content-Type': 'application/json', authorization: localStorage.token || '' },
    body: body && JSON.stringify(body) });
  const data = await res.json();
  if (res.status === 401 && path !== 'verify') { delete localStorage.token; location.hash = 'account'; }
  if (!res.ok) throw new Error(data.error);
  return data;
}
export function el(tag, props = {}, ...kids) {
  const node = lighten(tag, props, document.createElement(tag));
  node.append(...kids);
  return node;
}
export const run = fn => async () => { try { await fn(); } catch (e) { alert(e.message); } };

export async function render() {
  const key = location.hash.slice(1);
  const [title, page] = pages[key] || pages.home;
  const box = el('div');
  document.querySelector('#app').replaceChildren(el('h1', {}, title), box);
  try { await page(box); } catch (e) { box.append(el('p', {}, e.message)); }
}
for (const [k, [label]] of Object.entries(pages))
  document.querySelector('#nav').append(el('a', { href: '#' + k }, label));
document.querySelector('#foot').textContent = copyright;
document.body.style.fontSize = localStorage.size || '16px';
addEventListener('hashchange', render);
const offline = el('p', { textContent: '⚠️ គ្មានអ៊ីនធឺណិត សូមបើកអ៊ីនធឺណិត', style: 'position:sticky;top:0;background:#b3261e;color:#fff;padding:8px' });
document.body.prepend(offline);
const online = () => { offline.hidden = navigator.onLine; };
addEventListener('online', () => { online(); render(); });
addEventListener('offline', online);
online();
render();
