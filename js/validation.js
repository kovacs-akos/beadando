document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('contact-form');
  const messages = document.getElementById('form-messages');
  if(!form) return;
  function showMessage(text, ok=true){
    messages.classList.remove('hidden');
    messages.innerHTML = `<p>${text}</p>`;
    messages.style.borderLeft = ok ? '4px solid #2b8a72' : '4px solid #c94a4a';
  }
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const people = Number(form.people.value);
    const date = form.date.value;
    const route = form.route.value;
    const agree = form.agree.checked;
    const errors = [];
    if(!name) errors.push('A név megadása kötelező.');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRe.test(email)) errors.push('Érvényes e-mail cím szükséges.');
    const phoneRe = /^\+?\d[\d \-]{5,}$/;
    if(phone && !phoneRe.test(phone)) errors.push('Telefonformátum nem megfelelő.');
    if(!Number.isFinite(people) || people < 1 || people > 50) errors.push('Résztvevők száma 1 és 50 között legyen.');
    if(date){
      const chosen = new Date(date);
      const today = new Date(); today.setHours(0,0,0,0);
      if(chosen < today) errors.push('A dátum nem lehet múltbéli.');
    }
    if(!route) errors.push('Válassz útvonalat.');
    if(!agree) errors.push('El kell fogadni a részvételi feltételeket.');
    if(errors.length){
      showMessage('<strong>Hibák:</strong><br>' + errors.join('<br>'), false);
      return;
    }
    showMessage('Köszönjük! A jelentkezés sikeresen elküldve.', true);
    form.reset();
  });
});