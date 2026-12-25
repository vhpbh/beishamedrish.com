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

const tabs = [...document.querySelectorAll('[role=tab]')];
function selectPath(selected) {
  for (const tab of tabs) {
    const active = selected === tab;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  }
  document.getElementById('selected-name').textContent = selected.textContent;
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectPath(tab));
  tab.addEventListener('keydown', event => {
    const target = {ArrowLeft: index + 1, ArrowRight: index - 1, Home: 0, End: tabs.length - 1}[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const next = tabs[(target + tabs.length) % tabs.length];
    selectPath(next);
    next.focus();
  });
});

const quotes = [...document.querySelectorAll('.quote figure')];
let currentQuote = 0;
document.querySelectorAll('.quote button').forEach((button, index) => {
  button.addEventListener('click', () => {
    currentQuote = (currentQuote + (index ? 1 : -1) + quotes.length) % quotes.length;
    quotes.forEach((quote, i) => quote.hidden = i !== currentQuote);
  });
});
