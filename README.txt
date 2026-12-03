SMARTSIP BOTTLE APP - WEEK 4 VERSION

HOW TO OPEN
1. Extract SmartSip_Bottle_App.zip.
2. Open Visual Studio Code and choose File > Open Folder > SmartSip_Bottle_App.
3. Open index.html. Right-click it and choose "Open with Live Server"
   (install the Live Server extension if needed), or double-click index.html
   to open it in a browser.
Keep the three files named index.html, style.css and script.js in the same folder.

FEATURES
- Log water with +150 ml, +250 ml, +500 ml or the main log button.
- View daily hydration progress and today's activity.
- Set your daily water goal and reminder interval.
- Reminder timer (NEW): the reminder light turns on when the interval ends.
- Dismiss a reminder (NEW): turns the light off and restarts the interval.
- Pause and resume reminders (NEW).
- Ignored reminders end by themselves (NEW) and the next interval starts.
- Preview a bottle connection state (demo only).
- Data and preferences are saved in this browser using localStorage.

WHAT CHANGED IN WEEK 5
- Countdown (NEW): the Reminder interval card shows "next in m:ss", "reminder active now" or "reminders paused".
- Undo last drink (NEW): removes a drink logged by mistake and updates progress.
- Real browser notification (NEW): after "Connect bottle" the browser may ask permission.
  If you allow it, a real notification appears with each reminder. Light reminders work either way.
  (Notifications need the page opened with Live Server or from a web address; they may not work from a plain file.)
- Drink logging is labelled as a preview feature until the product owner decides.

WHAT CHANGED IN WEEK 4
- Reminders are now real. Before, the interval was only a saved setting.
- Added a "1 minute (test)" interval so reminders can be shown quickly.
- Progress and drinks now reset each new day.
- A damaged saved state no longer breaks the page.
- The reminder interval is checked as well as the daily goal.
- Code is formatted over many lines and commented with the requirement it covers.
- Menu link renamed to "Today's activity".

LINK TO THE SYSTEM SPECIFICATION
- FR01 Reminder starts when the interval ends .... script.js: startReminders()
- FR02 Visible reminder light ................... script.js: fireReminder(), .alert style
- FR03 Dismiss restarts the interval ............ script.js: dismissReminder()
- FR04 Pause and resume ......................... script.js: togglePause()
- FR05 Ignored reminder ends, no overlap ........ script.js: fireReminder() timeout
- FR06/FR08 Phone notification only when the demo phone is connected;
  light reminders work either way.

QUICK TEST CHECKLIST
1. Choose "1 minute (test)", press Save preferences, wait 1 minute: the light pulses.
2. Press Dismiss reminder: the light turns off.
3. Wait for the next reminder and ignore it: it ends after about 30 seconds.
4. Press Pause reminders: no reminder appears. Press Resume reminders: reminders return.
5. Press Connect bottle, wait for a reminder: a phone-notification message appears
   (and a real browser notification if you allowed it).
6. Log a drink: progress and Today's activity update. Reload: data is still there.
7. Watch the countdown on the Reminder interval card. Press Undo last drink: the last drink is removed.

IMPORTANT
This is a front-end prototype. "Connect bottle" is a demonstration only;
it does not connect to physical hardware, Bluetooth, sensors, or a real
notification service. The reminder only runs while the page is open in the browser.
Drink logging is still under review: the system specification keeps tracking for
later versions, so the product owner decides whether it stays in version 1.
