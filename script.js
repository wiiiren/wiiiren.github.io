// The site works without this file. It only closes the mobile menu after a link is tapped.
document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    document.getElementById('nav-toggle').checked = false;
  });
});
