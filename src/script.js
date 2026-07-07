/* ============================================
   script.js — 삼창수산 × BYMONOLOG
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- REVIEWS DATA ---- */
  const reviews = [
    { name: '한소연', text: '장어 제품 특유의 끝맛이 싫었는데, 이건 마무리가 깔끔해서 좋았습니다. 그래서 먹고 나서도 부담이 없고 계속 손이 가는 제품이에요.', role: '고객' },
    { name: '윤상철', text: '지인에게 선물했는데 다 먹고 나서 다시 구매해달라고 해서 한 번 더 주문했습니다. 이런 반응이면 제품은 확실한 것 같네요.', role: '고객' },
    { name: '장성민', text: '바쁜 일상에서도 간편하게 챙길 수 있어서 좋습니다. 양도 적당하고 먹고 나서 부담이 없어서 꾸준히 먹어볼 생각입니다.', role: '고객' },
    { name: '김은희', text: '건강식품 먹으면 속이 불편한 경우도 있었는데, 이건 그런 느낌 없이 편하게 넘어가서 좋습니다. 그래서 더 꾸준히 먹게 되는 것 같아요.', role: '고객' },
    { name: '정우성', text: '운동하고 나서 하나씩 먹고 있는데, 몸 관리하는 느낌이 들어서 좋습니다. 다른 제품보다 훨씬 깔끔하고 먹기 편해서 계속 이걸로 갈 것 같습니다.', role: '고객' },
    { name: '최유진', text: '선물용으로 구매했는데, 포장부터 깔끔해서 받는 분도 만족하셨어요. 제품 자체도 괜찮다고 하셔서 다음에는 부모님께도 따로 주문해드릴 생각입니다.', role: '고객' },
    { name: '이재훈', text: '장어즙은 냄새 때문에 망설였는데, 이 제품은 생각보다 깔끔해서 먹기 괜찮았습니다. 완전히 무맛은 아니지만 자연스러운 정도라 계속 먹을 수 있을 것 같아요.', role: '고객' },
    { name: '박순자', text: '남편이랑 같이 먹으려고 주문했는데, 처음에는 걱정했지만 생각보다 잘 드셔서 만족스럽습니다. 너무 진하거나 자극적이지 않아서 부담 없이 드실 수 있는 점이 좋았습니다.', role: '고객' },
    { name: '김도현', text: '아침마다 하나씩 챙겨 먹는 루틴으로 자리 잡았습니다. 예전에는 건강식품을 잘 안 챙겼는데, 이건 맛이 부담 없어서 꾸준히 먹기 좋네요. 확실히 피로감이 덜 쌓이는 느낌이라 계속 먹어볼 생각입니다.', role: '고객' },
    { name: '오지현', text: '처음엔 선물용으로 구매했는데 반응이 좋아서 저도 같이 먹고 있습니다. 전체적으로 \'잘 만든 제품\'이라는 느낌이 강하고, 패키지부터 섭취 편의성까지 신경 쓴 게 보입니다.', role: '고객' },
  ];

  /* ---- RENDER REVIEWS ---- */
  const track = document.getElementById('reviewsTrack');
  if (track) {
    reviews.forEach(r => {
      const card = document.createElement('div');
      card.className = 'review-card';
      card.innerHTML = `
        <p class="review-quote">${r.text}</p>
        <div class="review-author">
          <img class="review-avatar" src="cdn_images/default_profile.png" alt="${r.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 36 36%22><circle cx=%2218%22 cy=%2218%22 r=%2218%22 fill=%22%23222%22/></svg>'">
          <div>
            <div class="review-name">${r.name}</div>
            <div class="review-role">${r.role}</div>
          </div>
        </div>
      `;
      track.appendChild(card);
    });

    /* Duplicate for infinite scroll effect */
    reviews.forEach(r => {
      const card = document.createElement('div');
      card.className = 'review-card';
      card.setAttribute('aria-hidden', 'true');
      card.innerHTML = `
        <p class="review-quote">${r.text}</p>
        <div class="review-author">
          <img class="review-avatar" src="cdn_images/default_profile.png" alt="${r.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 36 36%22><circle cx=%2218%22 cy=%2218%22 r=%2218%22 fill=%22%23222%22/></svg>'">
          <div>
            <div class="review-name">${r.name}</div>
            <div class="review-role">${r.role}</div>
          </div>
        </div>
      `;
      track.appendChild(card);
    });
  }

  /* ---- INFINITE SCROLL ANIMATION ---- */
  let scrollPos = 0;
  let isPaused = false;
  const trackEl = document.getElementById('reviewsTrack');

  function animateReviews() {
    if (!trackEl) return;
    const cardWidth = trackEl.querySelector('.review-card')?.offsetWidth + 20 || 400;
    const totalWidth = cardWidth * (reviews.length * 2);

    if (!isPaused) {
      scrollPos += 0.5;
      if (scrollPos >= totalWidth / 2) scrollPos = 0;
      trackEl.style.transform = `translateX(-${scrollPos}px)`;
    }
    requestAnimationFrame(animateReviews);
  }

  if (trackEl) {
    trackEl.addEventListener('mouseenter', () => { isPaused = true; });
    trackEl.addEventListener('mouseleave', () => { isPaused = false; });
    requestAnimationFrame(animateReviews);
  }

  /* ---- NAV SCROLL EFFECT ---- */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ---- INTERSECTION OBSERVER REVEAL ---- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

});