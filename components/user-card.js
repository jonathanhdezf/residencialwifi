/**
 * Componente UserCard
 * Tarjeta reutilizable para mostrar información de usuario
 */

class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['username', 'status', 'role', 'avatar'];
  }

  connectedCallback() {
    this.render();
    this.setupEventListeners();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    const username = this.getAttribute('username') || 'Usuario';
    const status = this.getAttribute('status') || 'unknown';
    const role = this.getAttribute('role') || 'resident';
    const avatar = this.getAttribute('avatar') || '';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--font-main, Arial, sans-serif);
        }

        .user-card {
          background: var(--glass-surface, rgba(15, 15, 20, 0.6));
          border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.12));
          border-radius: var(--radius-lg, 1.25rem);
          padding: 1.5rem;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .user-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .user-header {
          display: flex;
          align-items: center;
          margin-bottom: 1rem;
        }

        .user-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4f46e5, #ec4899);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          margin-right: 1rem;
          font-size: 1.2rem;
        }

        .user-info {
          flex: 1;
        }

        .user-name {
          font-weight: 600;
          font-size: 1.1rem;
          margin: 0;
          color: var(--primary, white);
        }

        .user-role {
          font-size: 0.8rem;
          color: var(--text-muted, #94a3b8);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .user-status {
          padding: 0.35rem 1rem;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: inline-block;
        }

        .status-paid {
          background: rgba(16, 185, 129, 0.2);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.3);
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.1);
        }

        .status-pending {
          background: rgba(245, 158, 11, 0.2);
          color: #fbbf24;
          border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .status-overdue {
          background: rgba(244, 63, 94, 0.2);
          color: #fb7185;
          border: 1px solid rgba(244, 63, 94, 0.3);
        }

        .status-unknown {
          background: rgba(148, 163, 184, 0.2);
          color: #cbd5e1;
          border: 1px solid rgba(148, 163, 184, 0.3);
        }
      </style>

      <div class="user-card">
        <div class="user-header">
          <div class="user-avatar">${this.getInitials(username)}</div>
          <div class="user-info">
            <h3 class="user-name">${username}</h3>
            <div class="user-role">${this.formatRole(role)}</div>
          </div>
          <div class="user-status status-${status}">
            ${this.formatStatus(status)}
          </div>
        </div>
      </div>
    `;
  }

  getInitials(username) {
    const names = username.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return username.substring(0, 2).toUpperCase();
  }

  formatRole(role) {
    switch (role) {
      case 'admin':
        return 'Administrador';
      case 'resident':
        return 'Residente';
      default:
        return role.charAt(0).toUpperCase() + role.slice(1);
    }
  }

  formatStatus(status) {
    switch (status) {
      case 'paid':
        return 'Pagado';
      case 'pending':
        return 'Pendiente';
      case 'overdue':
        return 'Vencido';
      default:
        return 'Desconocido';
    }
  }

  setupEventListeners() {
    // Podemos añadir eventos personalizados aquí si es necesario
    this.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('user-card-click', {
        detail: {
          username: this.getAttribute('username'),
          role: this.getAttribute('role')
        },
        bubbles: true,
        composed: true
      }));
    });
  }
}

customElements.define('user-card', UserCard);

export { UserCard };