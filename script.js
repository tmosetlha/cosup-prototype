// ============================================================
//  COSUP — Community Oriented Substance Use Programme
//  JavaScript | 5 Watermelons · XISD5319
// ============================================================

/**
 * showView — toggles between Website and Mobile App views
 * @param {string} view - either 'website' or 'app'
 */
function showView(view) {
  // Hide all views
  document.querySelectorAll('.view').forEach(function(v) {
    v.classList.remove('active');
  });

  // Deactivate all toggle buttons
  document.querySelectorAll('.toggle-btn').forEach(function(b) {
    b.classList.remove('active');
  });

  // Show the selected view
  document.getElementById('view-' + view).classList.add('active');

  // Activate the clicked button
  event.target.classList.add('active');
}