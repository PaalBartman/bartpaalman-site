(function () {
  // Days until the wedding, counted from today's local date (not UTC).
  // Runs before ../script.js (both defer), which then applies the chosen language.
  var el = document.getElementById('countdown');
  if (!el) return;

  var now = new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var target = new Date(2027, 4, 22);
  var days = Math.round((target - today) / 86400000);

  var nl;
  var en;
  if (days > 1) {
    nl = 'Nog ' + days + ' dagen';
    en = days + ' days to go';
  } else if (days === 1) {
    nl = 'Nog 1 dag';
    en = '1 day to go';
  } else if (days === 0) {
    nl = 'Vandaag is het zover!';
    en = 'Today is the day!';
  } else {
    nl = 'Getrouwd op 22 mei 2027';
    en = 'Married on 22 May 2027';
  }

  el.setAttribute('data-nl', nl);
  el.setAttribute('data-en', en);
  el.textContent = nl;
})();
