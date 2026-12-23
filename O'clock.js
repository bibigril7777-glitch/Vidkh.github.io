import { el } from './app.js';
export default box => {
  const time = el('h2'), date = el('p');
  const tick = () => {
    const now = new Date(), timeZone = 'Asia/Phnom_Penh';
    time.textContent = now.toLocaleTimeString('km-KH', { timeZone });
    date.textContent = now.toLocaleDateString('km-KH', { timeZone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };
  tick();
  box.append(time, date, el('small', {}, 'ម៉ោងកម្ពុជា (UTC+7)'));
  const timer = setInterval(() => box.isConnected ? tick() : clearInterval(timer), 1000);
};
