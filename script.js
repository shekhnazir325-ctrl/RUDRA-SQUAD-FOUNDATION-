const menuButton=document.querySelector('.menu-button');
const navLinks=document.querySelector('.nav-links');
menuButton?.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',open)});
navLinks?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>navLinks.classList.remove('open')));
let language='hi';
document.querySelector('.lang-button')?.addEventListener('click',()=>{language=language==='hi'?'en':'hi';document.documentElement.lang=language==='hi'?'hi':'en';document.querySelectorAll('[data-hi][data-en]').forEach(el=>{el.innerHTML=el.dataset[language]})});
document.getElementById('year').textContent=new Date().getFullYear();
