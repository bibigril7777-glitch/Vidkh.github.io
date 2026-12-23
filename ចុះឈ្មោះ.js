import { api, el, run } from './app.js';
export default box => {
  if (localStorage.token) return box.append(el('a', { href: '#feed' }, 'អ្នកបានចូលហើយ — មើលព័ត៌មាន'));
  const name = el('input', { placeholder: 'ឈ្មោះរបស់អ្នក', maxLength: 40 });
  box.append(name, el('button', { onclick: run(async () => {
    localStorage.token = (await api('register', { name: name.value })).token;
    location.hash = 'feed';
  }) }, 'ចូលកម្មវិធី'));
};
