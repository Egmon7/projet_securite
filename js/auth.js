const JanusAuth = {
  ACCOUNTS: {
    'jean.dupont@email.com': {
      password: 'User@2026',
      role: 'user',
      name: 'Jean Dupont',
      initials: 'JD',
    },
    'admin@janusvault.com': {
      password: 'Admin@2026',
      role: 'admin',
      name: 'Admin Janus',
      initials: 'AJ',
    },
  },

  login(email, password) {
    const account = this.ACCOUNTS[email.trim().toLowerCase()];
    if (!account || account.password !== password) return null;
    const session = {
      email: email.trim().toLowerCase(),
      role: account.role,
      name: account.name,
      initials: account.initials,
    };
    sessionStorage.setItem('janusSession', JSON.stringify(session));
    return session;
  },

  logout() {
    sessionStorage.removeItem('janusSession');
    window.location.href = document.body.hasAttribute('data-admin-area') ? '../login.html' : 'login.html';
  },

  getSession() {
    try {
      return JSON.parse(sessionStorage.getItem('janusSession'));
    } catch {
      return null;
    }
  },

  getLoginPath() {
    return document.body.hasAttribute('data-admin-area') ? '../login.html' : 'login.html';
  },

  getHomePath(role) {
    if (role === 'admin') {
      return document.body.hasAttribute('data-admin-area') ? 'dashboard.html' : 'admin/dashboard.html';
    }
    return document.body.hasAttribute('data-admin-area') ? '../dashboard.html' : 'dashboard.html';
  },

  requireRole(expectedRole) {
    const session = this.getSession();
    if (!session) {
      window.location.href = this.getLoginPath();
      return null;
    }
    if (expectedRole && session.role !== expectedRole) {
      window.location.href = this.getHomePath(session.role);
      return null;
    }
    return session;
  },

  fillUserHeader() {
    const session = this.getSession();
    if (!session) return;
    document.querySelectorAll('[data-user-name]').forEach((el) => {
      el.textContent = session.name;
    });
    document.querySelectorAll('[data-user-initials]').forEach((el) => {
      el.textContent = session.initials;
    });
    document.querySelectorAll('[data-user-role]').forEach((el) => {
      el.textContent = session.role === 'admin' ? 'Administrateur' : 'Utilisateur';
    });
  },
};
