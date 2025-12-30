# Daily Activity Tracker

This project is a lightweight, client‑side web application for tracking how much time you spend on common daily activities such as studying, watching videos, exercising, enjoying entertainment, and sleeping. It has been designed with simplicity in mind – there is no back‑end server or database; everything is stored locally in your browser using `localStorage`. The interface presents clear buttons for incrementing or decrementing time in 15‑minute intervals and automatically visualizes the distribution of your day with coloured progress bars.

## Features

- **Predefined categories:** Study, Watching Content, Exercise, Entertainment, and Sleep. You can adjust these by editing the `activities` array in `script.js`.
- **Date selector:** Track your habits for any day. Use the built‑in date picker to navigate between days. Each date stores its own set of values.
- **15‑minute increments:** Click `+` or `–` to add or subtract 15 minutes. Durations never drop below zero.
- **Visual summary:** A coloured bar for each activity displays its share of the day. When no time is logged the bar is empty.
- **Local storage:** All data lives in your browser. Closing the tab or restarting your computer will not clear your entries. The “Reset Day” button clears the selected day.
- **Responsive design:** The layout adapts to small screens, making it usable on phones and tablets.

## Running Locally

1. Clone or download this repository to your computer.
2. Open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari). No additional setup is required.

## Deploying to GitHub Pages

You can host the tracker for free using GitHub Pages:

1. **Create a new repository** on your GitHub account (for example, `daily-activity-tracker`).
2. **Upload or commit** all files from this project (`index.html`, `style.css`, `script.js` and `README.md`) to the repository. You can drag‑and‑drop via the web interface or use Git with the commands:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages** in the repository settings:
   - Navigate to **Settings → Pages**.
   - Under “Branch,” select **`main`** (or the default branch) and choose the root ( `/` ) directory.
   - Click **Save**. GitHub will build and deploy your site. After a few moments you’ll see a public URL such as `https://<your-username>.github.io/<your-repo>/`.
4. **Visit the URL** to use your tracker from anywhere. Because the application stores data in your browser’s `localStorage`, each device will maintain its own set of tracked activities.

## Customising the Application

You can tailor the tracker to your needs:

- **Add or remove activities:** Modify the `activities` array near the top of `script.js`.
- **Change the time increment:** Change the value passed to `updateActivity` in the event listeners (currently set to ±15 minutes).
- **Adjust colours:** The colour scheme is defined in CSS variables at the top of `style.css`. Summary bar colours are set in the `summaryColors` array in `script.js`.

Feel free to fork and enhance the project. Contributions are welcome!