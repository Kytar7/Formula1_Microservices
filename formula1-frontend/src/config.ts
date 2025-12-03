// В dev-режиме используем относительный путь и прокси Vite (см. vite.config.ts),
// чтобы не ловить CORS. VITE_DRIVER_SERVICE_URL можно пробросить для продакшена.
const FALLBACK_DRIVER_SERVICE_URL = '';

export const DRIVER_SERVICE_URL =
  import.meta.env.VITE_DRIVER_SERVICE_URL ?? FALLBACK_DRIVER_SERVICE_URL;

export const DRIVERS_ENDPOINT = `${DRIVER_SERVICE_URL}/drivers`;

