# 💧 SmartSip – Smart Reusable Water Bottle Application

*CTEC2713 – Agile Development Team Project*

SmartSip is a student project focused on developing a smart reusable water bottle concept supported by a web-based hydration application. The aim is to help users build a regular water-drinking routine through hydration tracking, reminder intervals and an interactive reminder experience.

The project combines a physical bottle concept with a digital companion application. The current deliverable is a front-end prototype demonstrating the main user interactions.

---

## 👥 Project Team

| Team Member | Role |
|---|---|
| Utsav Khatiwada | Scrum Master |
| Abinash Shrestha | Team Member |
| Spandan BK | Team Member |

*Scrum Master – Utsav Khatiwada*

The Scrum Master supports team coordination, communication, sprint planning, task tracking, progress monitoring and Sprint Review preparation. Jira is used to organise tasks and monitor project progress.

---

## 🎯 Project Objectives

- Help users remember to drink water regularly.
- Provide a simple and interactive hydration dashboard.
- Allow users to monitor daily hydration progress.
- Introduce reminder intervals and a visible reminder light.
- Explore the connection between a reusable bottle and a digital application.
- Develop the product through an iterative Agile/Scrum approach.

---

# 📅 Development Progress – Weeks 1 to 5

The following sections document the development journey and improvements made throughout the five weeks.

## Week 1 – Project Introduction and Initial Planning

*Main focus: Understanding the problem and developing the product idea.*

During the first week, the team discussed the idea of creating a Smart Reusable Water Bottle. We identified a common problem: people often forget to drink water while studying, working or completing their daily activities.

The team discussed possible solutions, including:

- A reusable water bottle with a reminder light.
- A digital application to support hydration habits.
- Notifications to remind users to drink water.
- A simple and user-friendly product experience.

*Scrum Master contribution:*
- Helped organise the initial team discussions.
- Encouraged team members to share their ideas.
- Helped identify the project's main objectives.
- Supported the team in establishing an initial product direction.

*Outcome:* The SmartSip concept and its main purpose were established.

## Week 2 – Research, Requirements and Team Organisation

*Main focus: Researching the product and identifying essential requirements.*

During Week 2, the team continued researching similar products and discussing the features that would make SmartSip useful and practical.

The team considered reminder lights, mobile notifications and the importance of keeping the first version simple.

We also started organising project activities and supporting documentation through Jira.

*Scrum Master contribution:*
- Helped coordinate team activities.
- Supported the identification of important product requirements.
- Uploaded relevant project documents to Jira.
- Helped organise tasks and follow up on team progress.
- Encouraged the team to prioritise realistic features.

*Outcome:* The initial requirements and project direction became clearer.

## Week 3 – Initial Application Prototype

*Main focus: Developing the first SmartSip web application prototype.*

During Week 3, the team made significant progress by developing an initial browser-based application.

The prototype introduced several important features:

- Hydration dashboard.
- Water intake logging.
- Daily hydration goal.
- Progress indicators.
- Drink history.
- Reminder settings.
- Simulated bottle connection.

The team also reviewed the application during a Sprint Review and discussed completed work and future improvements.

*Scrum Master contribution:*
- Helped coordinate development activities.
- Monitored the progress of agreed tasks.
- Supported the preparation of the Sprint Review.
- Helped identify unfinished work and future improvements.
- Encouraged the team to distinguish implemented features from simulated functionality.

*Outcome:* An initial working application prototype was established.

## Week 4 – Reminder Functionality and Application Improvements

*Main focus: Making the reminder system functional.*

During Week 4, the application was improved by introducing an operational reminder system rather than simply saving a reminder interval.

The following improvements were introduced:

- Real reminder interval checking.
- A visible reminder light when the interval ends.
- Dismiss reminder functionality.
- Pause and resume reminder controls.
- Automatic ending of ignored reminders after approximately 30 seconds.
- A one-minute testing interval.
- Daily hydration progress and drink data reset when a new day begins.
- Improved saved-state handling to prevent damaged local data from breaking the application.
- Additional validation of reminder intervals and daily goals.
- Improved code formatting and comments.

*Scrum Master contribution:*
- Helped monitor the implementation of the reminder requirements.
- Followed up on development progress.
- Supported communication about outstanding functionality.
- Helped review the product against its intended requirements.

*Outcome:* The reminder functionality became an important working part of the SmartSip prototype.

## Week 5 – Countdown, Undo and Browser Notifications

*Main focus: Improving the reminder experience and application usability.*

During Week 5, additional functionality was introduced to make the application more interactive and useful.

### New features

*1. Reminder Countdown*

The reminder interval card now displays the remaining time until the next reminder in minutes and seconds.

*2. Undo Last Drink*

Users can undo their most recent drink entry if they accidentally record an incorrect amount. The hydration total and progress are updated accordingly.

*3. Browser Notifications*

The application can request browser notification permission. If permission is granted and the browser supports the feature, a real browser notification can appear when a reminder occurs.

*4. Drink Logging Preview*

Drink logging remains labelled as a preview feature until the product owner confirms whether it should be included in Version 1.

*5. Improved Reminder Status*

The reminder card can display:
- The next reminder countdown.
- Reminder active status.
- Paused reminder status.

*Scrum Master contribution:*
- Helped coordinate the team's progress.
- Supported the review of newly introduced functionality.
- Followed up on outstanding requirements.
- Helped ensure the prototype documentation reflects the actual implementation.
- Supported preparation for further testing and future Sprint Reviews.

*Outcome:* The SmartSip application became more complete, with improved reminder visibility, notification support and drink-entry management.

---

# ✨ Main Application Features

| Feature | Description |
|---|---|
| Hydration Dashboard | Displays daily hydration information. |
| Water Logging | Allows users to record water intake. |
| Daily Goal | Allows users to set a hydration target. |
| Progress Tracking | Displays progress towards the daily goal. |
| Reminder Interval | Allows users to configure reminder frequency. |
| Reminder Light | Displays a visible reminder when the interval ends. |
| Dismiss Reminder | Turns off the active reminder and restarts the interval. |
| Pause and Resume | Allows users to pause and restart reminders. |
| Reminder Countdown | Displays the remaining time until the next reminder. |
| Undo Last Drink | Reverses the most recent drink entry. |
| Browser Notifications | Displays notifications when browser support and permission allow. |
| Today's Activity | Displays the user's daily activity. |
| Local Storage | Saves application data and preferences in the current browser. |
| Bottle Connection Preview | Demonstrates a possible future bottle connection. |

---

# 🛠️ Technologies Used

- *HTML5* – Application structure.
- *CSS3* – Styling and responsive user interface.
- *JavaScript* – Application functionality and interactions.
- *LocalStorage* – Saving user data and preferences in the browser.
- *Browser Notifications API* – Browser-based reminder notifications.
- *Visual Studio Code* – Development environment.
- *GitHub* – Source code management and project documentation.
- *Jira* – Agile task management and sprint tracking.

---

# 📂 Project Structure

The main application consists of three files:

text
SmartSip_Bottle_App/
│
├── index.html
├── style.css
├── script.js
└── README.md

- index.html – Contains the application structure.
- style.css – Contains the visual design and styling.
- script.js – Contains application logic, reminders, countdowns, drink logging and local storage functionality.
- README.md – Contains project documentation and development progress.

---

# 🚀 How to Run the Application

1. Download or clone the SmartSip repository.
2. Extract the project folder if downloaded as a ZIP file.
3. Open Visual Studio Code.
4. Select *File → Open Folder*.
5. Choose the SmartSip_Bottle_App folder.
6. Open index.html.
7. Right-click and select *Open with Live Server*.

Alternatively, open index.html directly in a browser.

*Important:* Keep index.html, style.css and script.js in the same folder.

---

# 🧪 Testing Checklist

The following tests can be performed to verify the application's functionality.

| Test | Expected Result |
|---|---|
| Set a daily hydration goal | The selected goal is saved. |
| Log 150 ml of water | Hydration progress increases. |
| Log 250 ml or 500 ml | The total updates correctly. |
| Set a one-minute reminder | The reminder starts after the selected interval. |
| Wait for the reminder | The visible reminder light activates. |
| Dismiss a reminder | The light turns off and the next interval starts. |
| Ignore a reminder | The reminder ends automatically after approximately 30 seconds. |
| Pause reminders | No new reminder should appear while paused. |
| Resume reminders | Reminder functionality starts again. |
| Connect bottle | The demonstration connection state is displayed. |
| Allow browser notifications | Browser notifications can appear when supported. |
| Undo last drink | The latest drink entry is removed. |
| Reload the application | Saved data and preferences remain available in the same browser. |
| Start a new day | Daily progress and drinks reset. |
| Check countdown | The remaining reminder time is displayed. |

---

# 📋 Functional Requirements

The reminder system is designed around the following requirements:

| Requirement | Description | Implementation |
|---|---|---|
| FR01 | Reminder starts when the interval ends. | startReminders() |
| FR02 | Visible reminder light activates. | fireReminder() and .alert styling |
| FR03 | Dismissing a reminder restarts the interval. | dismissReminder() |
| FR04 | Users can pause and resume reminders. | togglePause() |
| FR05 | Ignored reminders end automatically without overlapping. | fireReminder() timeout |
| FR06/FR08 | Phone notification behaviour depends on the demonstration connection and browser support. | Browser notification functionality |

---

# ⚠️ Current Limitations

SmartSip is currently a front-end prototype, not a fully connected commercial product.

The following limitations should be considered:

1. *No physical hardware integration:* The Connect Bottle feature is simulated. There is no actual Bluetooth, sensor or physical bottle connection.
2. *Browser dependency:* Browser notifications require supported browser functionality and user permission.
3. *Application must remain open:* The reminder system runs while the application page is open.
4. *Local data storage:* User data is stored in the browser using LocalStorage. It is not synchronised across devices.
5. *Drink logging scope:* Drink logging is currently a preview feature pending the product owner's Version 1 decision.

---

# 🔮 Future Improvements

Potential improvements for future development include:

- Investigating Bluetooth connectivity.
- Exploring water-level sensors.
- Developing a physical reminder light.
- Improving mobile notification support.
- Conducting user testing and collecting feedback.
- Reviewing and confirming the Version 1 feature scope.
- Improving the application's usability and accessibility.
- Exploring cloud-based data synchronisation.

---

# 👨‍💻 Individual Contribution – Scrum Master

As Scrum Master, my responsibility throughout the SmartSip project has been to support the team in following an organised Agile development process.

My contributions include:

- Facilitating team discussions and collaboration.
- Helping the team understand and prioritise requirements.
- Organising and monitoring tasks using Jira.
- Following up on development progress.
- Supporting sprint planning and Sprint Review preparation.
- Helping identify blockers and unfinished tasks.
- Maintaining communication between team members.
- Supporting documentation and project progress reporting.

The five-week development process demonstrates how the original product idea developed into a functional browser-based prototype through continuous improvements and team collaboration.

---

# 📌 Conclusion

SmartSip started as an idea for a reusable water bottle that could remind people to drink water regularly. Across five weeks, the team developed this idea into a browser-based application with hydration tracking, reminder functionality, countdowns, browser notifications and additional user controls.

The project demonstrates the use of Agile development principles, teamwork, iterative improvement and practical software development.

Further development will focus on testing, user feedback, finalising the product requirements and investigating the possibility of connecting the application to physical bottle hardware.

---

*Project:* SmartSip – Smart Reusable Water Bottle  
*Course:* CTEC2713 Agile Development Team Project  
*Scrum Master:* Utsav Khatiwada  
*Team Members:* Abinash Shrestha and Spandan BK  
*Development Period:* Weeks 1–5  
