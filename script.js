
document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  toggle && toggle.addEventListener('click', () => navList.classList.toggle('show'));

  const method = document.getElementById('method');
  const mobileDetails = document.getElementById('mobileMoneyDetails');
  const bankDetails = document.getElementById('bankDetails');
  if(method){
    method.addEventListener('change', (e) => {
      if(e.target.value === 'mobile_money'){
        mobileDetails.style.display = 'block';
        bankDetails.style.display = 'none';
      } else {
        mobileDetails.style.display = 'none';
        bankDetails.style.display = 'block';
      }
    });
  }

  const navLinks = document.querySelectorAll('.nav-list a');
  const sections = document.querySelectorAll('main section');
  function onScroll(){
    let index = sections.length;
    while(--index && window.scrollY + 140 < sections[index].offsetTop) {}
    navLinks.forEach(link => link.classList.remove('active'));
    const id = sections[index] && sections[index].id;
    const active = document.querySelector('.nav-list a[href="#' + id + '"]');
    active && active.classList.add('active');
  }
  onScroll();
  window.addEventListener('scroll', onScroll);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('inview'); });
  }, {threshold: 0.12});
  document.querySelectorAll('section, .card, .gallery-item').forEach(el => observer.observe(el));

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lbCaption.textContent = img.alt || '';
      lb.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });
  lbClose && lbClose.addEventListener('click', () => { lb.style.display = 'none'; document.body.style.overflow = ''; });
  lb && lb.addEventListener('click', (e) => { if(e.target === lb){ lb.style.display = 'none'; document.body.style.overflow = ''; } });

  const donationForm = document.getElementById('donationForm');
  donationForm && donationForm.addEventListener('submit', function(e){ e.preventDefault(); alert('Donation intent recorded (demo). Replace placeholders with your payment details to accept funds.'); donationForm.reset(); });

  const contactForm = document.getElementById('contactForm');
  contactForm && contactForm.addEventListener('submit', function(e){ e.preventDefault(); alert('Message sent — we will get back to you soon!'); contactForm.reset(); });
});
