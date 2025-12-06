document.getElementById('year').textContent = new Date().getFullYear();

function submitContact(e){
  e.preventDefault();
  const f = e.target;
  const data = {
    name: f.name.value,
    email: f.email.value,
    message: f.message.value
  };
  // Simple client-side mailto fallback. Replace with Netlify Forms or Formspree for production.
  const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
  location.href = `mailto:indinojasper@gmail.com?subject=${encodeURIComponent('Portfolio inquiry')}&body=${body}`;
}
