document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const errorEl = document.getElementById('login-error');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.email.value;
    const password = form.password.value;
    const session = JanusAuth.login(email, password);

    if (!session) {
      errorEl.classList.remove('hidden');
      return;
    }

    errorEl.classList.add('hidden');
    window.location.href = session.role === 'admin' ? 'admin/dashboard.html' : 'dashboard.html';
  });

  document.querySelectorAll('[data-fill-login]').forEach((btn) => {
    btn.addEventListener('click', () => {
      form.email.value = btn.dataset.email;
      form.password.value = btn.dataset.password;
    });
  });
});
