// Small extras only. The page works fully without JavaScript.

// Start lights: five reds come on one by one, then "lights out".
(function () {
  var lights = document.querySelector('.lights');
  if (!lights) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var dots = lights.querySelectorAll('span');
  dots.forEach(function (dot, i) {
    setTimeout(function () {
      dot.style.background = 'var(--red)';
      dot.style.boxShadow = '0 0 10px var(--red)';
    }, 300 + i * 350);
  });
  setTimeout(function () {
    dots.forEach(function (dot) {
      dot.style.background = '';
      dot.style.boxShadow = '';
    });
  }, 300 + dots.length * 350 + 600);
})();

// Clicking anywhere on a timing-sheet row jumps to that write-up.
document.querySelectorAll('.board tbody tr[data-target]').forEach(function (row) {
  row.addEventListener('click', function (e) {
    if (e.target.closest('a')) return;
    location.hash = row.getAttribute('data-target');
  });
});

// Keep the footer year current.
var year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
