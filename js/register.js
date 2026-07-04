document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('register-form');
  const errorEl = document.getElementById('register-error');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = form.password.value;
    const confirm = form.confirm.value;

    if (password !== confirm) {
      errorEl.textContent = 'Les mots de passe ne correspondent pas.';
      errorEl.classList.remove('hidden');
      return;
    }

    errorEl.classList.add('hidden');
    window.location.href = 'login.html';
  });
});
