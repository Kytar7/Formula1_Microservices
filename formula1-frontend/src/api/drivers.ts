import type { Driver, DriverPayload } from '../types';
import { DRIVERS_ENDPOINT } from '../config';

export const fetchDrivers = async (): Promise<Driver[]> => {
  const response = await fetch(DRIVERS_ENDPOINT);

  if (!response.ok) {
    throw new Error('Не удалось получить список пилотов');
  }

  return response.json();
};

export const createDriver = async (payload: DriverPayload): Promise<Driver> => {
  const response = await fetch(DRIVERS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Не удалось добавить пилота');
  }

  return response.json();
};


