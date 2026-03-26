// ============================================================
//  COSUP — Community Oriented Substance Use Programme
//  JavaScript | 5 Watermelons · XISD5319
// ============================================================

/**
 * showView — toggles between Website and Mobile App views
 */
function showView(view, event) {
  document.querySelectorAll('.view').forEach(function(v) {
    v.classList.remove('active');
  });
  document.querySelectorAll('.toggle-btn').forEach(function(b) {
    b.classList.remove('active');
  });
  document.getElementById('view-' + view).classList.add('active');
  if (event && event.target) {
    event.target.classList.add('active');
  }
}

/**
 * toggleDark — switches between light and dark mode
 */
function toggleDark() {
  const html = document.documentElement;
  const btn = document.getElementById('darkBtn');
  const isDark = html.getAttribute('data-theme') === 'dark';

  if (isDark) {
    html.setAttribute('data-theme', 'light');
    btn.textContent = '🌙';
    btn.title = 'Switch to Dark Mode';
    localStorage.setItem('cosup-theme', 'light');
  } else {
    html.setAttribute('data-theme', 'dark');
    btn.textContent = '☀️';
    btn.title = 'Switch to Light Mode';
    localStorage.setItem('cosup-theme', 'dark');
  }
}

/**
 * On page load — restore saved theme preference
 */
(function() {
  const saved = localStorage.getItem('cosup-theme');
  const btn = document.getElementById('darkBtn');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (btn) { btn.textContent = '☀️'; btn.title = 'Switch to Light Mode'; }
  }
})();