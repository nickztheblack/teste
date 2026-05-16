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

  const contactForm = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  if(contactForm){
    contactForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      formMsg.textContent = 'Enviando...';
      try{
        const resp = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email })
        });
        const data = await resp.json();
        if(resp.ok) formMsg.textContent = data.message || 'Mensagem enviada com sucesso.';
        else formMsg.textContent = data.message || 'Erro ao enviar a mensagem.';
        contactForm.reset();
      }catch(err){
        formMsg.textContent = 'Erro de rede: ' + err.message;
      }
    });
  }
});
