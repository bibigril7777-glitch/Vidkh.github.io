import { api, el } from './app.js';
export default async box => {
  const n = (await api('me')).views || 0;
  box.append(el('p', {}, 'មើលវីដេអូ និងរូបថតឲ្យបាន 150 ដង'), el('progress', { max: 150, value: n, style: 'width:100%' }),
    el('p', {}, n >= 150 ? '🎉 បេសកកម្មជោគជ័យ!' : `បានមើល ${n}/150`),
    el('small', {}, 'ចុចចាក់វីដេអូ ឬចុចលើរូបថត ដើម្បីរាប់ (ម្តងរៀងរាល់ 3 វិនាទី)'));
};
