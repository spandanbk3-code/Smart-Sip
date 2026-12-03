// SmartSip prototype - script.js
// Front-end demo. Data is saved in this browser (localStorage).
// The reminder timer is real; "Connect bottle" is a demo only.

const KEY = 'smartsip-demo-v1';
const ALLOWED_INTERVALS = [1, 30, 45, 60, 90, 120];   // minutes (1 = test option)
const REMINDER_TIMEOUT_MS = 2 * 60 * 1000;            // FR05: an ignored reminder ends after 2 min

const defaults = {
  consumed: 0,
  goal: 2000,
  drinks: [],
  reminders: true,
  interval: 30,
  connected: false,
  day: ''
};

// ---------- State ----------
function loadState() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch (error) {
    return { ...defaults };            // bad saved data must not break the page
  }
}

let s = loadState();

// Start a new day: clear yesterday's drinks
const todayKey = new Date().toDateString();
if (s.day !== todayKey) {
  s.day = todayKey;
  s.consumed = 0;
  s.drinks = [];
}
if (!ALLOWED_INTERVALS.includes(Number(s.interval))) s.interval = 30;

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
const fmt = n => Number(n).toLocaleString();

function save() {
  localStorage.setItem(KEY, JSON.stringify(s));
}

function toast(text) {
  $('toast').textContent = text;
  $('toast').classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2200);
}

// ---------- Reminders (FR01 to FR05) ----------
let nextTimer = null;       // waits for the next reminder
let ignoreTimer = null;     // ends a reminder nobody answered
let reminderActive = false;
let nextAt = 0;             // time the next reminder is due (milliseconds)

// FR01: start the interval. Does nothing while reminders are paused (FR04).
function startReminders() {
  clearTimeout(nextTimer);
  if (!s.reminders) return;
  nextAt = Date.now() + s.interval * 60 * 1000;
  nextTimer = setTimeout(fireReminder, s.interval * 60 * 1000);
}

// FR02: light on. FR06/FR08: phone notification only if the demo phone is connected.
function fireReminder() {
  reminderActive = true;
  render();
  if (s.connected) {
    toast('Phone notification: time for a sip');
    showBrowserNotification();           // a real notification if the user allowed it
  }
  const timeout = Math.min(REMINDER_TIMEOUT_MS, s.interval * 60 * 1000 / 2);   // never overlaps the next one
  clearTimeout(ignoreTimer);
  ignoreTimer = setTimeout(() => { endReminder(); startReminders(); }, timeout); // FR05
}

function endReminder() {
  clearTimeout(ignoreTimer);
  reminderActive = false;
  render();
}

// Real browser notification (only if the person allowed it)
function showBrowserNotification() {
  try {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('SmartSip', { body: 'Time for a sip of water' });
    }
  } catch (error) { /* notifications are optional */ }
}

// Shows how long until the next reminder
function updateCountdown() {
  let text = 'based on your settings';
  if (!s.reminders) {
    text = 'reminders paused';
  } else if (reminderActive) {
    text = 'reminder active now';
  } else if (nextAt) {
    const left = Math.max(0, Math.round((nextAt - Date.now()) / 1000));
    text = 'next in ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
  }
  $('nextText').textContent = text;
}

// FR03: dismiss turns the light off and restarts the interval
function dismissReminder() {
  endReminder();
  startReminders();
}

// FR04: pause and resume
function togglePause() {
  s.reminders = !s.reminders;
  save();
  endReminder();
  startReminders();
  toast(s.reminders ? 'Reminders resumed' : 'Reminders paused');
}

// ---------- Drawing the page ----------
function render() {
  const pct = Math.min(100, Math.round(s.consumed / s.goal * 100));

  $('consumed').textContent = fmt(s.consumed);
  $('goalText').textContent = fmt(s.goal);
  $('goalStat').textContent = fmt(s.goal) + ' ml';
  $('percent').textContent = pct + '%';
  $('water').style.height = pct + '%';
  $('bar').style.width = pct + '%';
  $('left').textContent = fmt(Math.max(0, s.goal - s.consumed)) + ' ml';
  $('count').textContent = s.drinks.length;
  $('intervalStat').textContent = s.reminders ? 'Every ' + s.interval + ' min' : 'Paused';

  $('connection').textContent = s.connected ? '● Demo bottle connected' : '● Bottle not connected';
  $('connect').textContent = s.connected ? 'Disconnect' : 'Connect bottle';

  // Reminder light, dismiss and pause controls
  $('lightStatus').textContent = reminderActive
    ? 'Time to drink!'
    : (s.reminders ? (s.connected ? 'Connected · Ready' : 'Ready') : 'Paused');
  $('light').classList.toggle('alert', reminderActive);
  $('dismiss').hidden = !reminderActive;
  $('pause').textContent = s.reminders ? 'Pause reminders' : 'Resume reminders';

  $('reminders').checked = s.reminders;
  $('interval').value = s.interval;
  $('goal').value = s.goal;

  $('undo').disabled = !s.drinks.length;
  updateCountdown();

  $('entries').innerHTML = s.drinks.length
    ? [...s.drinks].reverse().map(d =>
        `<div class="entry"><span>💧 Water · ${d.time}</span><b>+${d.amount} ml</b></div>`
      ).join('')
    : '<div class="empty">◌<b>No drinks logged yet</b><small>Your drinks will appear here.</small></div>';
}

// ---------- Logging drinks ----------
function add(ml) {
  s.consumed += ml;
  s.drinks.push({
    amount: ml,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });
  save();
  render();
  toast(ml + ' ml added to your progress');
}

// Remove the last logged drink (for mistakes)
function undoDrink() {
  const last = s.drinks.pop();
  if (!last) return;
  s.consumed = Math.max(0, s.consumed - last.amount);
  save();
  render();
  toast('Last drink removed');
}

document.querySelectorAll('[data-ml]').forEach(button => {
  button.onclick = () => add(+button.dataset.ml);
});
$('log').onclick = () => add(250);

// ---------- Buttons ----------
$('connect').onclick = () => {
  s.connected = !s.connected;
  save();
  render();
  toast(s.connected ? 'Demo bottle connected' : 'Demo bottle disconnected');
  // Ask once for permission to show real notifications
  if (s.connected && 'Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
};

$('undo').onclick = undoDrink;
$('dismiss').onclick = dismissReminder;
$('pause').onclick = togglePause;

$('save').onclick = () => {
  const goal = +$('goal').value;
  const interval = +$('interval').value;
  if (!Number.isFinite(goal) || goal < 250 || goal > 6000) {
    toast('Choose a goal from 250 to 6,000 ml');
    return;
  }
  if (!ALLOWED_INTERVALS.includes(interval)) {
    toast('Choose a reminder interval from the list');
    return;
  }
  s.goal = goal;
  s.interval = interval;
  s.reminders = $('reminders').checked;
  save();
  endReminder();
  startReminders();                      // a new interval takes effect straight away
  $('saved').textContent = 'Your preferences are saved on this device.';
  toast('Preferences saved');
};

// ---------- Start ----------
$('today').textContent = new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
save();
startReminders();
render();
setInterval(updateCountdown, 1000);
