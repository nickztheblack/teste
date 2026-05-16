document.addEventListener('DOMContentLoaded', ()=>{
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', ()=>{
      const shown = nav.style.display === 'flex';
      nav.style.display = shown ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
    });
  }

  // local static feedback logic
  let formOpen = false;
  let currentRating = 0;
  window.toggleForm = function(){
    formOpen = !formOpen;
    const el = document.getElementById('feedback-form');
    const chevron = document.getElementById('form-chevron');
    el.style.display = formOpen ? 'block' : 'none';
    chevron.style.transform = formOpen ? 'rotate(180deg)' : '';
  }

  window.setRating = function(val){
    currentRating = val;
    document.getElementById('f-rating').value = val;
    const btns = document.querySelectorAll('.star-btn');
    btns.forEach((b, i) => {
      b.style.opacity = i < val ? '1' : '0.3';
    });
  }

  window.submitFeedback = function(){
    const name = document.getElementById('f-name').value.trim();
    const plant = document.getElementById('f-plant').value.trim();
    const comment = document.getElementById('f-comment').value.trim();
    const rating = parseInt(document.getElementById('f-rating').value);
    const msg = document.getElementById('form-msg');

    if (!name || !plant || !comment || !rating) {
      msg.style.display = 'block';
      msg.style.color = '#f87171';
      msg.textContent = '⚠ Preencha todos os campos obrigatórios.';
      return;
    }

    msg.style.display = 'block';
    msg.style.color = '#3dba6a';
    msg.textContent = '✓ Feedback enviado com sucesso! (versão estática)';
    document.getElementById('f-name').value = '';
    document.getElementById('f-plant').value = '';
    document.getElementById('f-comment').value = '';
    document.getElementById('f-rating').value = 0;
    window.setRating(0);
  }

  window.filterFeedbacks = function(env){
    const cards = document.querySelectorAll('#feedback-list .card-anim');
    cards.forEach(card => {
      card.style.display = (env === 'all' || card.dataset.env === env) ? 'block' : 'none';
    });
  }

  window.filterResearch = function(env){
    const cards = document.querySelectorAll('#research-list .card-anim');
    cards.forEach(card => {
      card.style.display = (env === 'all' || card.dataset.env === env) ? 'block' : 'none';
    });
  }
});
