document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('upload-modal');
  if (!modal) return;

  const open = () => {
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };

  const close = () => {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  document.querySelectorAll('[data-open-upload]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      open();
    });
  });

  modal.querySelectorAll('[data-close-upload]').forEach((el) => {
    el.addEventListener('click', close);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) close();
  });

  const form = document.getElementById('upload-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    close();
  });

  if (new URLSearchParams(window.location.search).get('deposit') === '1') {
    open();
    window.history.replaceState({}, '', window.location.pathname);
  }
});
