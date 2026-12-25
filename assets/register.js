/* Large titles are printed out of register and come true when they are on screen. Out of sight they drift again. Styles: .slip in pages.css */
{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-true',e.isIntersecting)),{threshold:.35});document.querySelectorAll('.slip,.trues').forEach(e=>io.observe(e))}
