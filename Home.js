import { el } from './app.js';
export default box => box.append(
  el('p', {}, 'សូមស្វាគមន៍មកកាន់បណ្តាញសង្គមខ្មែរ! ចែករំលែក និងជជែកជាមួយមិត្តភក្តិ។'),
  el('a', { href: localStorage.token ? '#feed' : '#register' }, localStorage.token ? 'មើលព័ត៌មាន' : 'ចុះឈ្មោះ'));
