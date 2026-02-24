/**
 * Utilidades de Formateo
 * Funciones para formatear datos de manera consistente
 */

/**
 * Formatea una fecha en formato legible
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} Fecha formateada
 */
function formatDate(date) {
  if (!date) return 'N/A';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Formatea un monto monetario
 * @param {number|string} amount - Monto a formatear
 * @param {string} currency - Código de moneda (por defecto 'MXN')
 * @returns {string} Monto formateado
 */
function formatCurrency(amount, currency = 'MXN') {
  if (typeof amount === 'string') {
    amount = parseFloat(amount);
  }
  
  if (isNaN(amount)) return 'N/A';
  
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2
  }).format(amount);
}

/**
 * Formatea un número como porcentaje
 * @param {number} value - Valor a formatear
 * @param {number} decimals - Decimales a mostrar (por defecto 2)
 * @returns {string} Porcentaje formateado
 */
function formatPercentage(value, decimals = 2) {
  if (isNaN(value)) return 'N/A%';
  
  return new Intl.NumberFormat('es-MX', {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value / 100);
}

/**
 * Formatea bytes a unidad legible
 * @param {number} bytes - Cantidad en bytes
 * @returns {string} Cantidad formateada con unidad
 */
function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Formatea velocidad de internet
 * @param {number} speed - Velocidad en Mbps
 * @returns {string} Velocidad formateada
 */
function formatSpeed(speed) {
  if (typeof speed === 'string') {
    speed = parseFloat(speed);
  }
  
  if (isNaN(speed)) return '0 Mbps';
  
  return `${speed} Mbps`;
}

/**
 * Formatea un estado de pago a texto legible
 * @param {string} status - Estado ('paid', 'pending', 'overdue')
 * @returns {string} Texto del estado
 */
function formatPaymentStatus(status) {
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

/**
 * Obtiene la clase CSS correspondiente a un estado de pago
 * @param {string} status - Estado ('paid', 'pending', 'overdue')
 * @returns {string} Clase CSS
 */
function getPaymentStatusClass(status) {
  switch (status) {
    case 'paid':
      return 'status-paid';
    case 'pending':
      return 'status-pending';
    case 'overdue':
      return 'status-error';
    default:
      return 'status-unknown';
  }
}

/**
 * Formatea un nombre de usuario
 * @param {string} username - Nombre de usuario
 * @returns {string} Nombre formateado
 */
function formatUsername(username) {
  if (!username) return 'Usuario Anónimo';
  
  // Si el nombre de usuario es un email, tomar solo la parte antes del @
  if (username.includes('@')) {
    return username.split('@')[0];
  }
  
  return username;
}

/**
 * Genera iniciales a partir de un nombre
 * @param {string} name - Nombre completo
 * @returns {string} Iniciales
 */
function getInitials(name) {
  if (!name) return '??';
  
  const words = name.trim().split(/\s+/);
  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }
  
  return (words[0][0] + words[1][0]).toUpperCase();
}

/**
 * Formatea un texto para mostrar como título
 * @param {string} text - Texto a formatear
 * @returns {string} Texto formateado como título
 */
function formatTitle(text) {
  if (!text) return '';
  
  return text
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Trunca un texto si es demasiado largo
 * @param {string} text - Texto a truncar
 * @param {number} maxLength - Longitud máxima
 * @param {string} suffix - Sufijo para indicar truncamiento
 * @returns {string} Texto truncado
 */
function truncateText(text, maxLength = 50, suffix = '...') {
  if (!text || typeof text !== 'string') return '';
  
  if (text.length <= maxLength) return text;
  
  return text.substring(0, maxLength - suffix.length) + suffix;
}

/**
 * Valida si un email tiene formato correcto
 * @param {string} email - Email a validar
 * @returns {boolean} True si es válido
 */
function isValidEmail(email) {
  if (!email) return false;
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Valida si una contraseña es segura
 * @param {string} password - Contraseña a validar
 * @param {number} minLength - Longitud mínima (por defecto 8)
 * @returns {boolean} True si es segura
 */
function isSecurePassword(password, minLength = 8) {
  if (!password || password.length < minLength) return false;
  
  // Debe contener al menos una mayúscula, una minúscula, un número y un carácter especial
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
}

export {
  formatDate,
  formatCurrency,
  formatPercentage,
  formatBytes,
  formatSpeed,
  formatPaymentStatus,
  getPaymentStatusClass,
  formatUsername,
  getInitials,
  formatTitle,
  truncateText,
  isValidEmail,
  isSecurePassword
};