const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function pad(n) {
  return String(n).padStart(2, '0');
}

function setDigit(id, val) {
  const el = document.getElementById(id);
  if (el.textContent !== val) {
    el.textContent = val;
    el.classList.remove('changed');
    void el.offsetWidth; // force reflow to restart animation
    el.classList.add('changed');
  }
}

function update() {
  const now = new Date();
  const h = pad(now.getHours());
  const m = pad(now.getMinutes());
  const s = pad(now.getSeconds());

  setDigit('h1', h[0]);
  setDigit('h2', h[1]);
  setDigit('m1', m[0]);
  setDigit('m2', m[1]);
  setDigit('s1', s[0]);
  setDigit('s2', s[1]);

  document.getElementById('date-display').textContent =
    `${DAYS[now.getDay()].slice(0, 3)}  ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;

  const pct = (now.getSeconds() / 59) * 100;
  document.getElementById('progress').style.width = pct + '%';
}

update();
setInterval(update, 1000);
