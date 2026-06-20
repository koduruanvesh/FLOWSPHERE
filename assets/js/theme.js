/**
 * FlowSphere AI - Theme Switcher Controller
 * Handles dark/light theme state, localStorage caching, and system preferences.
 */

(function () {
  'use strict';

  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Retrieve theme choice from localStorage or system preferred settings
  const getSavedTheme = () => {
    const saved = localStorage.getItem('flowsphere-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  // Set theme properties on the document body and UI button
  const setTheme = (theme) => {
    if (theme === 'light') {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Theme');
      themeToggleBtn.setAttribute('title', 'Switch to Dark Theme');
      localStorage.setItem('flowsphere-theme', 'light');
    } else {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      themeToggleBtn.setAttribute('aria-label', 'Switch to Light Theme');
      themeToggleBtn.setAttribute('title', 'Switch to Light Theme');
      localStorage.setItem('flowsphere-theme', 'dark');
    }
  };

  // Initialize Theme on startup
  const activeTheme = getSavedTheme();
  setTheme(activeTheme);

  // Click Event Listener
  themeToggleBtn.addEventListener('click', () => {
    const nextTheme = body.classList.contains('dark-theme') ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  // Listen to external OS theme changes
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    if (!localStorage.getItem('flowsphere-theme')) {
      setTheme(e.matches ? 'light' : 'dark');
    }
  });
})();
