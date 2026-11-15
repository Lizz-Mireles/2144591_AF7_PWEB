// ---------- Aparición de cada beca al hacer scroll ----------
const becas = document.querySelectorAll('.beca');

if ('IntersectionObserver' in window) {
  becas.forEach(b => b.classList.add('reveal'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  becas.forEach(b => observer.observe(b));
}

// ---------- Botón volver arriba ----------
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 500);
});

toTop.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

// ---------- Alerta al abrir un enlace externo o el correo ----------
document.querySelectorAll('a[data-alert]').forEach(link => {
  link.addEventListener('click', () => alert(link.dataset.alert));
});
