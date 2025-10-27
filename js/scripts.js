/* Menu hambúrguer e toggle nav (mobile) */
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if(menuBtn && navLinks){
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });
  }

  /* Fechar submenu com ESC (acessibilidade) */
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){
      document.querySelectorAll('.nav-links.open').forEach(n => n.classList.remove('open'));
      document.querySelectorAll('.modal-backdrop').forEach(m=> m.style.display='none');
    }
  });

  /* Toast helper */
  window.showToast = function(message, timeout = 3000){
    let t = document.querySelector('.toast');
    if(!t){
      t = document.createElement('div');
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = message;
    t.style.display = 'block';
    setTimeout(()=> { t.style.display = 'none'; }, timeout);
  };

  /* Modal helper */
  window.showModal = function(html){
    let b = document.querySelector('.modal-backdrop');
    if(!b){
      b = document.createElement('div');
      b.className = 'modal-backdrop';
      b.innerHTML = `<div class="modal"><button class="close" aria-label="fechar">×</button><div class="modal-body"></div></div>`;
      document.body.appendChild(b);
      b.querySelector('.close').addEventListener('click', ()=> b.style.display='none');
    }
    b.querySelector('.modal-body').innerHTML = html;
    b.style.display = 'flex';
  };

  /* Exemplo de validação visual: adicionar .valid após blur */
  document.querySelectorAll('input[data-validate]').forEach(input => {
    input.addEventListener('blur', () => {
      if(input.checkValidity()) input.classList.add('valid'); else input.classList.remove('valid');
    });
  });
});

function toggleMenu() {
  const nav = document.querySelector('nav ul');
  nav.classList.toggle('active');
}
