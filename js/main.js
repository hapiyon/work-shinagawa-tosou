/* ============================================
   品川塗装 JavaScript
============================================ */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav__link');
  const pageTop = document.getElementById('pageTop');
  const faqItems = document.querySelectorAll('.faq__item');

  // ---------- ハンバーガーメニュー ----------
  function toggleMenu() {
    const isOpen = hamburger.classList.toggle('is-open');
    nav.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    hamburger.classList.remove('is-open');
    nav.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  // ナビリンククリックでメニューを閉じる
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // メニュー外クリックで閉じる
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // ---------- スクロール時の処理 ----------
  function onScroll() {
    const scrollY = window.scrollY;

    // ページトップボタン表示/非表示
    if (pageTop) {
      pageTop.classList.toggle('is-visible', scrollY > 400);
    }

    // アクティブナビゲーション
    updateActiveNav();
  }

  // ---------- アクティブナビ更新 ----------
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + window.innerHeight / 3;

    let currentId = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ---------- FAQアコーディオン ----------
  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    if (!question || !answer) return;

    question.addEventListener('click', function () {
      const isExpanded = question.getAttribute('aria-expanded') === 'true';

      // 他の開いているアイテムを閉じる
      faqItems.forEach(function (other) {
        if (other !== item) {
          const otherQ = other.querySelector('.faq__question');
          const otherA = other.querySelector('.faq__answer');
          if (otherQ && otherA) {
            otherQ.setAttribute('aria-expanded', 'false');
            otherA.hidden = true;
          }
        }
      });

      // 現在のアイテムをトグル
      const nextState = !isExpanded;
      question.setAttribute('aria-expanded', String(nextState));
      answer.hidden = !nextState;
    });
  });

  // ---------- スムーススクロール（href="#..."リンク） ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  // ---------- 初期化 ----------
  onScroll();

})();
