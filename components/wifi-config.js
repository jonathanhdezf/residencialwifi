/**
 * Componente WifiConfig
 * Panel de configuración de red WIFI
 */

class WifiConfig extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['ssid', 'password', 'enabled'];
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
    const ssid = this.getAttribute('ssid') || '';
    const password = this.getAttribute('password') || '';
    const enabled = this.getAttribute('enabled') === 'true';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--font-main, Arial, sans-serif);
        }

        .config-panel {
          background: var(--glass-surface, rgba(15, 15, 20, 0.6));
          border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.12));
          border-radius: var(--radius-lg, 1.25rem);
          padding: 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .panel-title {
          margin: 0;
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--primary, white);
        }

        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 24px;
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: .4s;
          border-radius: 24px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 4px;
          bottom: 4px;
          background-color: white;
          transition: .4s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: var(--accent, #6366f1);
        }

        input:checked + .slider:before {
          transform: translateX(26px);
        }

        .form-group {
          margin-bottom: 1.5rem;
          position: relative;
        }

        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          color: var(--text-muted, #94a3b8);
          font-weight: 500;
        }

        .form-input {
          width: 100%;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.12));
          color: white;
          padding: 0.875rem 1rem;
          border-radius: var(--radius-md, 0.75rem);
          font-family: inherit;
          font-size: 1rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-sizing: border-box;
        }

        .form-input:focus {
          outline: none;
          border-color: var(--accent, #6366f1);
          background: rgba(0, 0, 0, 0.4);
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
        }

        .qr-container {
          display: flex;
          justify-content: center;
          margin: 1.5rem 0;
        }

        .qr-placeholder {
          width: 150px;
          height: 150px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px dashed var(--glass-border, rgba(255, 255, 255, 0.12));
          border-radius: var(--radius-md, 0.75rem);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted, #94a3b8);
          font-size: 0.9rem;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.875rem 1.75rem;
          border-radius: var(--radius-md, 0.75rem);
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          border: none;
          transition: all 0.3s ease;
          text-decoration: none;
          background: var(--glass-highlight, rgba(255, 255, 255, 0.08));
          color: white;
          border: 1px solid transparent;
          width: 100%;
        }

        .btn:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-2px);
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--accent, #6366f1) 0%, #4f46e5 100%);
          box-shadow: 0 4px 15px rgba(99, 102, 241, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .btn-primary:hover {
          box-shadow: 0 8px 25px rgba(99, 102, 241, 0.5);
          filter: brightness(1.1);
        }

        .action-buttons {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .action-buttons .btn {
          width: 100%;
        }
      </style>

      <div class="config-panel">
        <div class="panel-header">
          <h3 class="panel-title">Configuración WiFi</h3>
          <label class="toggle-switch">
            <input type="checkbox" id="enableToggle" ${enabled ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>

        <div class="form-group">
          <label class="form-label" for="ssidInput">Nombre de Red (SSID)</label>
          <input type="text" id="ssidInput" class="form-input" value="${ssid}" placeholder="Nombre de la red WiFi">
        </div>

        <div class="form-group">
          <label class="form-label" for="passwordInput">Contraseña WiFi</label>
          <div style="display: flex; gap: 0.5rem;">
            <input type="password" id="passwordInput" class="form-input" value="${password}" placeholder="Contraseña de la red">
            <button type="button" id="showPasswordBtn" style="padding: 0.875rem; border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.12)); border-radius: var(--radius-md, 0.75rem); background: rgba(0,0,0,0.2); color: white; cursor: pointer;">👁️</button>
          </div>
        </div>

        <div class="qr-container">
          <div class="qr-placeholder" id="qrPlaceholder">
            Escanea para conectar
          </div>
        </div>

        <div class="action-buttons">
          <button id="saveBtn" class="btn btn-primary">Guardar Configuración</button>
          <button id="generateBtn" class="btn">Generar Contraseña</button>
        </div>
      </div>
    `;
  }

  setupEventListeners() {
    const saveBtn = this.shadowRoot.getElementById('saveBtn');
    const generateBtn = this.shadowRoot.getElementById('generateBtn');
    const enableToggle = this.shadowRoot.getElementById('enableToggle');
    const showPasswordBtn = this.shadowRoot.getElementById('showPasswordBtn');
    const passwordInput = this.shadowRoot.getElementById('passwordInput');

    saveBtn.addEventListener('click', () => {
      const ssid = this.shadowRoot.getElementById('ssidInput').value;
      const password = this.shadowRoot.getElementById('passwordInput').value;
      const enabled = this.shadowRoot.getElementById('enableToggle').checked;

      this.dispatchEvent(new CustomEvent('wifi-config-save', {
        detail: { ssid, password, enabled },
        bubbles: true,
        composed: true
      }));
    });

    generateBtn.addEventListener('click', () => {
      const newPassword = this.generateSecurePassword();
      this.shadowRoot.getElementById('passwordInput').value = newPassword;

      this.dispatchEvent(new CustomEvent('wifi-password-generated', {
        detail: { password: newPassword },
        bubbles: true,
        composed: true
      }));
    });

    enableToggle.addEventListener('change', () => {
      const ssid = this.shadowRoot.getElementById('ssidInput').value;
      const password = this.shadowRoot.getElementById('passwordInput').value;
      const enabled = this.shadowRoot.getElementById('enableToggle').checked;

      this.dispatchEvent(new CustomEvent('wifi-config-toggle', {
        detail: { ssid, password, enabled },
        bubbles: true,
        composed: true
      }));
    });

    showPasswordBtn.addEventListener('click', () => {
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        showPasswordBtn.textContent = '🔒';
      } else {
        passwordInput.type = 'password';
        showPasswordBtn.textContent = '👁️';
      }
    });
  }

  generateSecurePassword(length = 12) {
    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }
    return password;
  }

  updateConfig(ssid, password, enabled) {
    this.setAttribute('ssid', ssid);
    this.setAttribute('password', password);
    this.setAttribute('enabled', enabled.toString());
  }
}

customElements.define('wifi-config', WifiConfig);

export { WifiConfig };