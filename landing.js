const menu=document.querySelector('.menu');
const nav=document.querySelector('.header nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'סגירת תפריט':'פתיחת תפריט');nav.classList.toggle('visible',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('visible');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','פתיחת תפריט')}));
const faqTriggers=[...document.querySelectorAll('.faq-trigger')];
faqTriggers.forEach(trigger=>trigger.addEventListener('click',()=>{
  const shouldOpen=trigger.getAttribute('aria-expanded')!=='true';
  faqTriggers.forEach(button=>{
    const open=button===trigger&&shouldOpen;
    button.setAttribute('aria-expanded',String(open));
    const answer=document.getElementById(button.getAttribute('aria-controls'));
    answer.setAttribute('aria-hidden',String(!open));
    answer.inert=!open;
  });
}));

const quotes = [...document.querySelectorAll('.quote figure')];
let currentQuote = 0;
document.querySelectorAll('.quote button').forEach((button, index) => {
  button.addEventListener('click', () => {
    currentQuote = (currentQuote + (index ? 1 : -1) + quotes.length) % quotes.length;
    quotes.forEach((quote, i) => quote.hidden = i !== currentQuote);
  });
});
