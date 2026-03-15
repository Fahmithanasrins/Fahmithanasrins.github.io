/* ================================================
   FAHMITHA NASRIN S — Portfolio Scripts
   File: script.js
   ================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── Scroll Reveal ─────────────────────────── */
  var revealEls = document.querySelectorAll('.reveal');
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, i * 80);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(function (el) { revealObs.observe(el); });

  /* ── Nav shrink + active link ───────────────── */
  var nav      = document.getElementById('nav');
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    var current = '';
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 140) { current = sec.id; }
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  /* ── Hamburger Menu ─────────────────────────── */
  var burger = document.getElementById('burger');
  var mobNav = document.getElementById('mobNav');

  burger.addEventListener('click', function () {
    mobNav.classList.toggle('open');
    burger.innerHTML = mobNav.classList.contains('open') ? '&#10005;' : '&#9776;';
  });

  document.querySelectorAll('.mob-a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobNav.classList.remove('open');
      burger.innerHTML = '&#9776;';
    });
  });

  /* ── Smooth Scroll ──────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  console.log('✅ Fahmitha Nasrin S | Portfolio Loaded');
});
