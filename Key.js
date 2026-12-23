import { api, el, run, render } from './app.js';
export default async box => {
  const s = await api('key');
  box.append(el('p', {}, s.set ? '✅ មាន key ហើយ' : 'មិនទាន់មាន key'));
  if (!s.owner) return box.append(el('p', {}, 'មានតែម្ចាស់ server ទេដែលកែ key បាន។'));
  const input = el('input', { type: 'password', placeholder: 'ដាក់ API key', autocomplete: 'off' });
  box.append(input, el('button', { onclick: run(async () => { await api('key', { key: input.value.trim() }, 'PUT'); await render(); }) }, 'រក្សាទុក key'));
};
