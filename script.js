/*
 * Daily Activity Tracker
 *
 * This script powers a simple client-side application for tracking
 * how much time you spend on various daily activities. All data
 * is stored in the browser's localStorage, keyed by date. You can
 * navigate through different dates using the date picker and use
 * plus/minus buttons to increment or decrement time spent on
 * predefined activities. A doughnut chart visualizes the breakdown
 * of time per activity for the selected day.
 */

// Predefined list of activities. If you wish to add more categories,
// simply add another object with a `name` property.
const activities = [
  { name: 'Study' },
  { name: 'Watching Content' },
  { name: 'Exercise' },
  { name: 'Entertainment' },
  { name: 'Sleep' }
];

// References to DOM elements
const dateInput = document.getElementById('date');
const activitiesContainer = document.getElementById('activities');
const resetButton = document.getElementById('resetButton');
const summaryTable = document.getElementById('summaryTable');

// Define a set of colors for the summary bars. These correspond to
// the predefined activities and will repeat if more activities are added.
const summaryColors = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f', '#edc949', '#af7aa1'];
/**
 * Retrieve the entire data object from localStorage.
 * The object maps date strings (YYYY-MM-DD) to an object of
 * activity durations (in minutes).
 *
 * @returns {Object} The stored data object.
 */
function getStorageData() {
  try {
    return JSON.parse(localStorage.getItem('activityTrackerData')) || {};
  } catch (err) {
    console.error('Error parsing storage data:', err);
    return {};
  }
}

/**
 * Persist the given data object back into localStorage.
 *
 * @param {Object} data - The data object to save.
 */
function saveStorageData(data) {
  localStorage.setItem('activityTrackerData', JSON.stringify(data));
}

/**
 * Determine the date currently selected in the date picker. If no date
 * is selected (e.g. initial load), default to today's date.
 *
 * @returns {string} A date string in YYYY-MM-DD format.
 */
function getCurrentDate() {
  const value = dateInput.value;
  return value || new Date().toISOString().split('T')[0];
}

/**
 * Ensure that a given date has an entry in storage. If it doesn't,
 * initialize it with zeros for all activities. Returns the day's data.
 *
 * @param {string} date - The date key to load.
 * @returns {Object} The activity durations for the date.
 */
function loadDayData(date) {
  const data = getStorageData();
  if (!data[date]) {
    data[date] = {};
    activities.forEach(act => {
      data[date][act.name] = 0;
    });
    saveStorageData(data);
  }
  return data[date];
}

/**
 * Render the activity cards on screen and update the summary chart.
 */
function updateUI() {
  const date = getCurrentDate();
  const dayData = loadDayData(date);

  // Clear existing activity cards
  activitiesContainer.innerHTML = '';

  // Create a card for each activity
  activities.forEach(act => {
    const value = dayData[act.name] || 0;
    const card = document.createElement('div');
    card.className = 'activity-card';
    card.innerHTML = `
      <div class="activity-name">${act.name}</div>
      <div class="activity-controls">
        <button class="decrease" title="Decrease by 15 minutes">-</button>
        <span class="activity-value">${formatMinutes(value)}</span>
        <button class="increase" title="Increase by 15 minutes">+</button>
      </div>
    `;
    // Add event listeners for the plus/minus buttons
    const decrease = card.querySelector('.decrease');
    const increase = card.querySelector('.increase');
    decrease.addEventListener('click', () => updateActivity(act.name, -15));
    increase.addEventListener('click', () => updateActivity(act.name, 15));
    activitiesContainer.appendChild(card);
  });
  // Update the summary visualization
  updateSummary(dayData);
}

/**
 * Increment or decrement the time for a specific activity on the current day.
 * Safely handles negative values by flooring at zero.
 *
 * @param {string} name - The name of the activity to update.
 * @param {number} delta - Minutes to add (use negative to subtract).
 */
function updateActivity(name, delta) {
  const date = getCurrentDate();
  const data = getStorageData();
  const dayData = data[date] || {};
  const current = dayData[name] || 0;
  const newValue = Math.max(0, current + delta);
  dayData[name] = newValue;
  data[date] = dayData;
  saveStorageData(data);
  updateUI();
}

/**
 * Format a duration given in minutes into a human-friendly string. E.g.
 * 90 minutes becomes "1h 30m", while 45 becomes "45m".
 *
 * @param {number} mins - Duration in minutes.
 * @returns {string} A formatted time string.
 */
function formatMinutes(mins) {
  const hours = Math.floor(mins / 60);
  const minutes = mins % 60;
  let str = '';
  if (hours > 0) str += `${hours}h`;
  if (minutes > 0) str += (str ? ' ' : '') + `${minutes}m`;
  if (!str) str = '0m';
  return str;
}
/**
 * Build a simple summary table with progress bars showing the share
 * of each activity relative to the total time. If there is no
 * recorded time for the day, all bars will have zero width.
 *
 * @param {Object} dayData - A mapping of activity names to minutes spent.
 */
function updateSummary(dayData) {
  summaryTable.innerHTML = '';
  // Compute total minutes across all activities
  const total = activities.reduce((sum, act) => sum + (dayData[act.name] || 0), 0);
  activities.forEach((act, index) => {
    const value = dayData[act.name] || 0;
    const percent = total > 0 ? (value / total) * 100 : 0;
    const item = document.createElement('div');
    item.className = 'summary-item';
    item.innerHTML = `
      <div class="summary-label">${act.name} (${formatMinutes(value)})</div>
      <div class="progress-bar">
        <div class="progress-bar-inner" style="width: ${percent}%; background-color: ${summaryColors[index % summaryColors.length]};"></div>
      </div>
    `;
    summaryTable.appendChild(item);
  });
}

// Event listeners

// When the date picker changes, update the interface
dateInput.addEventListener('change', updateUI);

// Reset all activity times for the selected date when user clicks reset
resetButton.addEventListener('click', () => {
  // Ask for confirmation before resetting
  if (confirm('Reset data for the selected date?')) {
    const date = getCurrentDate();
    const data = getStorageData();
    data[date] = {};
    activities.forEach(act => {
      data[date][act.name] = 0;
    });
    saveStorageData(data);
    updateUI();
  }
});

// Initialize the app on first load
window.addEventListener('load', () => {
  // Set the date input to today's date by default
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;
  updateUI();
});
