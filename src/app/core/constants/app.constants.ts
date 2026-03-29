export const AppConstants = {
  SYSTEM_NAME: 'ASIA',
  SYSTEM_SUBTITLE: 'Desarrollo e innovacion',
  FULL_SYSTEM_NAME: 'Bienvenidos',
  VERSION: 'v1.1.0',

  STORAGE: {
    CURRENT_USER: 'currentUser',
  },

  ROUTES: {
  },

  MESSAGES: {
    ERRORS: {
      CONNECTION: 'Ocurrió un error al conectar con el servidor',
      LOAD_DATA: 'Error al cargar los datos',
      LOAD_PLANTS: 'No se pudieron cargar las plantas: ',
    },
    WARNINGS: {
      SELECT_PLANT: 'Por favor selecciona una planta para ver el monitor',
    },
    TITLES: {
      SUCCESS: 'Éxito',
      ERROR: 'Error',
      WARNING: 'Alerta',
      ATTENTION: 'Atención',
      SESSION_EXPIRED: 'Sesión Expirada',
      CONFIRM: 'Entendido',
    },
    TEXTS: {
      SESSION_EXPIRED:
        'Tu sesión ha finalizado debido a inactividad. Por favor, inicia sesión nuevamente para continuar.',
    },
  },

  TIMEOUTS: {
    INACTIVITY_LIMIT: 20 * 60 * 1000, // 20 minutes
  },

  COLORS: {
    PRIMARY: '#004a9f',
    SECONDARY: '#6c757d',
    ACCENT: '#6610f2',
    SUCCESS: '#198754',
    WARNING: '#ffc107',
    DANGER: '#dc3545',
    TEXT: '#1f2937',
    TEXT_MUTED: '#6b7280',
    BG: '#ffffff',
    BG_ALT: '#f5f6f8',
  },

  HEADERS: {
    SHOW_LOADER: 'X-Show-Loader',
    HANDLE_ERROR: 'X-Handle-Error',
  },
};
