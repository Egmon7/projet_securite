document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const menuBtn = document.getElementById('menu-btn');
  const page = document.body.dataset.page;

  const closeSidebar = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
  };

  const openSidebar = () => {
    if (!sidebar || !overlay) return;
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
  };

  if (menuBtn && sidebar && overlay) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.contains('-translate-x-full') ? openSidebar() : closeSidebar();
    });
    overlay.addEventListener('click', closeSidebar);
  }

  if (sidebar) {
    sidebar.querySelectorAll('a[href]').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 1024) closeSidebar();
      });
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      overlay?.classList.add('hidden');
      sidebar?.classList.remove('-translate-x-full');
    }
  });

  if (page) {
    document.querySelectorAll('[data-nav]').forEach((link) => {
      if (link.dataset.nav === page) {
        link.classList.add('bg-gray-100', 'text-btn');
        link.classList.remove('text-gray-500');
      }
    });
  }

  document.querySelectorAll('[data-logout]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      JanusAuth.logout();
    });
  });

  const userMenu = document.getElementById('user-menu');
  const userMenuBtn = document.getElementById('user-menu-btn');
  const userMenuDropdown = document.getElementById('user-menu-dropdown');

  const closeUserMenu = () => {
    if (!userMenuDropdown || !userMenuBtn) return;
    userMenuDropdown.classList.add('hidden');
    userMenuBtn.setAttribute('aria-expanded', 'false');
  };

  if (userMenuBtn && userMenuDropdown) {
    userMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = !userMenuDropdown.classList.contains('hidden');
      if (isOpen) {
        closeUserMenu();
      } else {
        userMenuDropdown.classList.remove('hidden');
        userMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    document.addEventListener('click', (e) => {
      if (!userMenu?.contains(e.target)) closeUserMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeUserMenu();
    });
  }

  const requiredRole = document.body.dataset.role;
  if (requiredRole) {
    const session = JanusAuth.requireRole(requiredRole);
    if (session) JanusAuth.fillUserHeader();
  }
});
